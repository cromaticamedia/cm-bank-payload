import nodemailer from 'nodemailer'

export const transporter = nodemailer.createTransport({
  host: 'smtp.gmail.com',
  port: 465,
  secure: true,
  auth: {
    user: process.env.MAIL_APP_USER || 'cromaticamedia.pe@gmail.com',
    pass: process.env.MAIL_APP_PASSWORD,
  },
})

export type SubmissionField = { field: string; value: unknown }

/**
 * Los únicos campos con trato especial. Todo lo demás se pinta como fila
 * normal, así que un formulario nuevo funciona sin tocar este archivo.
 * Cuando agregues un form con otros nombres, añádelos al alias que toque.
 */
const ROLES = {
  name: ['sender-name', 'name', 'full-name'],
  email: ['sender-email', 'email'],
  message: ['message', 'comments', 'details'],
} as const

type Role = keyof typeof ROLES

const ALL_ROLE_NAMES: string[] = Object.values(ROLES).flat()

/**
 * El plugin entrega `submissionData` sin tipar. Esto valida la forma y
 * devuelve el tipo, para que el config no tenga que castear.
 */
export const toSubmissionFields = (value: unknown): SubmissionField[] => {
  if (!Array.isArray(value)) return []
  return value.filter(
    (item): item is SubmissionField =>
      typeof item === 'object' &&
      item !== null &&
      typeof (item as SubmissionField).field === 'string',
  )
}

const findRole = (data: SubmissionField[], role: Role) =>
  data.find((f) => (ROLES[role] as readonly string[]).includes(f.field))

/** 'budget-range' → 'Budget range' */
const humanize = (name: string) => name.replace(/[-_]+/g, ' ').replace(/^./, (c) => c.toUpperCase())

const ISO_DATE = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}/

const stringify = (value: unknown): string => {
  if (value === null || value === undefined || value === '') return '—'
  if (typeof value === 'boolean') return value ? 'Yes' : 'No'
  if (Array.isArray(value)) return value.map(stringify).join(', ')
  // Los campos de fecha llegan serializados como ISO, no como Date
  if (typeof value === 'string' && ISO_DATE.test(value)) {
    const parsed = new Date(value)
    if (!Number.isNaN(parsed.getTime())) return parsed.toLocaleString('en-US')
  }
  return String(value)
}

/** Los valores vienen del visitante: escapa también comillas, entran en atributos */
const esc = (s: string) =>
  s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')

const row = (label: string, value: string) => `
    <tr>
      <td style="padding:10px 16px;font-weight:600;color:#0f172a;border-bottom:1px solid #e2e8f0;white-space:nowrap;vertical-align:top;">${esc(label)}</td>
      <td style="padding:10px 16px;color:#334155;border-bottom:1px solid #e2e8f0;word-break:break-word;">${esc(value)}</td>
    </tr>`

export const findSenderEmail = (data: SubmissionField[]): string | undefined => {
  const raw = findRole(data, 'email')?.value
  return typeof raw === 'string' && raw.includes('@') ? raw : undefined
}

export function buildSubmissionEmail(data: SubmissionField[]): string {
  const fields = Array.isArray(data) ? data : []

  const senderEmail = findSenderEmail(fields)
  const senderName = stringify(findRole(fields, 'name')?.value)
  const message = findRole(fields, 'message')?.value

  // Identidad primero, después todo lo que no tiene rol, en el orden del form
  const rows =
    row('Name', senderName) +
    (senderEmail ? row('Email', senderEmail) : '') +
    fields
      .filter((f) => !ALL_ROLE_NAMES.includes(f.field))
      .map((f) => row(humanize(f.field), stringify(f.value)))
      .join('')

  const messageBlock = message
    ? `<div style="margin-top:20px;padding:16px;background:#eff6ff;border-left:4px solid #2563eb;border-radius:4px;">
                <p style="margin:0 0 6px;font-weight:600;color:#0f172a;font-size:14px;font-family:Arial,Helvetica,sans-serif;">Message</p>
                <p style="margin:0;color:#334155;font-size:14px;line-height:1.6;font-family:Arial,Helvetica,sans-serif;">${esc(stringify(message))}</p>
              </div>`
    : ''

  const replyLink = senderEmail
    ? `<a href="mailto:${esc(senderEmail)}?subject=${encodeURIComponent('Following up on your inquiry')}" style="color:#2563eb;font-weight:600;text-decoration:none;">Reply to ${esc(senderName)}</a> to respond directly.`
    : 'Reply to this email to respond directly to the sender.'

  return `<!DOCTYPE html>
  <html>
    <head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"></head>
    <body style="margin:0;padding:0;background:#f1f5f9;">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f1f5f9;padding:24px 12px;">
        <tr><td align="center">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;background:#ffffff;border-radius:8px;overflow:hidden;box-shadow:0 1px 3px rgba(0,0,0,0.1);">
            <tr><td style="background:#2563eb;padding:28px 24px;">
              <h1 style="color:#ffffff;margin:0;font-size:20px;font-family:Arial,Helvetica,sans-serif;">New inquiry from the website</h1>
              <p style="color:#bfdbfe;margin:6px 0 0;font-size:13px;font-family:Arial,Helvetica,sans-serif;">A new contact form submission was received.</p>
            </td></tr>
            <tr><td style="padding:24px;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;font-size:14px;font-family:Arial,Helvetica,sans-serif;">
                ${rows}
              </table>
              ${messageBlock}
            </td></tr>
            <tr><td style="padding:16px 24px;background:#f8fafc;border-top:1px solid #e2e8f0;">
              <p style="margin:0;color:#94a3b8;font-size:12px;font-family:Arial,Helvetica,sans-serif;">
                Sent automatically from the website. ${replyLink}
              </p>
            </td></tr>
          </table>
        </td></tr>
      </table>
    </body>
  </html>`
}

export function buildSubmissionText(data: SubmissionField[]): string {
  const fields = Array.isArray(data) ? data : []
  return fields.map((f) => `${humanize(f.field)}: ${stringify(f.value)}`).join('\n')
}
