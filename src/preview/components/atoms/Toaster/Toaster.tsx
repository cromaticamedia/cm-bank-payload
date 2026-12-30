import { Toaster as SonnerToaster } from 'sonner'
import { cn } from '@/utils/styles'

type ToasterProps = React.ComponentProps<typeof SonnerToaster>

const Toaster = ({ className, ...props }: ToasterProps) => (
  <SonnerToaster
    richColors
    closeButton
    position="bottom-right"
    className={cn(className)}
    toastOptions={{
      classNames: {
        toast: 'bg-card text-card-foreground border border-border shadow-lg rounded-xl text-sm',
        title: 'font-semibold',
        description: 'text-muted-foreground',
        actionButton: 'bg-primary text-primary-foreground',
        cancelButton: 'bg-muted text-muted-foreground',
        closeButton: 'border-border',
      },
    }}
    {...props}
  />
)

export default Toaster
