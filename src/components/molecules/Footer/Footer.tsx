import pkg from '@/../package.json'
import { useTranslations } from '@/hooks/useTranslations'
import Image from 'next/image'
import type { LocaleCode } from '@/config/locales'
import LayoutContainer from '@/components/atoms/LayoutContainer'
import { Separator } from '@/components/atoms/Separator'
import translations from './translations.json'
import Link from 'next/link'
import Icon from '@/components/atoms/Icon'
import Typography from '@/components/atoms/Typography'
import { cn } from '@/utils/styles'
import NavLink from '@/components/atoms/NavLink/NavLink'

interface FooterProps {
  locale: LocaleCode
}

export default function Footer({ locale }: FooterProps) {
  const t = useTranslations(translations, locale)
  const year = new Date().getFullYear()
  const cromaticaLink = 'https://cromatica.media'
  const repoLink = 'https://github.com/cromaticamedia/cm-bank-payload'
  const logoSize = 28

  return (
    <footer className="w-full flex flex-col items-center justify-center pb-3 lg:pb-0">
      <Separator className="w-[90%] sm:w-[91%] lg:w-[97.9%]" />
      <LayoutContainer className="flex-row justify-center items-center py-4">
        <section className="lg:w-[40%]">
          <Link
            className="group flex items-center justify-center gap-2 w-fit lg:justify-start"
            href={repoLink}
            target="_blank"
          >
            <Icon
              name="GitBranchIcon"
              size={18}
              weight="bold"
              className="transition-colors group-hover:text-primary-500 dark:group-hover:text-primary-600"
            />
            <Typography
              variant="label5"
              htmlTag="span"
              className="font-primary text-neutral-200 dark:text-neutral-1000 shrink-0 transition-colors group-hover:text-primary-500 dark:group-hover:text-primary-600"
              text={pkg.name}
            />
            <Icon
              name="GitCommitIcon"
              size={18}
              weight="bold"
              className="transition-colors group-hover:text-primary-500 dark:group-hover:text-primary-600"
            />
            <Typography
              variant="label5"
              htmlTag="span"
              className="font-primary text-neutral-200 dark:text-neutral-1000 shrink-0 transition-colors group-hover:text-primary-500 dark:group-hover:text-primary-600"
              text={`v.${pkg.version}`}
            />
          </Link>
        </section>
        <section className="hidden lg:flex lg:justify-center lg:w-[25%]">
          <NavLink
            href={cromaticaLink}
            disableLoading
            rel="noopener noreferrer"
            target="_blank"
            className="w-fit hover:scale-130 transition-all cursor-pointer duration-300"
          >
            <div className={cn('shrink-0 dark:hidden')}>
              <Image
                src="/c-light.png"
                alt="Cromatica"
                width={logoSize}
                height={logoSize}
                className="object-contain"
              />
            </div>
            <div className={cn('shrink-0 hidden dark:block')}>
              <Image
                src="/c-dark.png"
                alt="Cromatica"
                width={logoSize}
                height={logoSize}
                className="object-contain"
              />
            </div>
          </NavLink>
        </section>
        <section className="items-center gap-y-1 gap-x-2 hidden lg:flex lg:flex-wrap lg:w-[40%] lg:justify-end">
          <Typography
            variant="label5"
            htmlTag="span"
            className="font-primary text-neutral-200 dark:text-neutral-1000 text-right shrink-0"
            text={`© ${year} ${t.mark}`}
          />
          {/* <Typography
            variant="label5"
            htmlTag="span"
            className="font-primary text-neutral-200 dark:text-neutral-1000 text-right shrink-0"
            text={t.rights}
          /> */}
        </section>
      </LayoutContainer>
    </footer>
  )
}
