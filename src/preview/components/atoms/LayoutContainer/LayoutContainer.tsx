import { cn } from '@/utils/styles'
import ProjectConfig from '@/preview/config'

interface LayoutContainerProps {
  children: React.ReactNode
  className?: string
  id?: string
}

const LayoutContainer = ({ children, className, id }: LayoutContainerProps) => {
  const commmonClasses = 'relative mx-auto flex px-2 md:px-0'
  return (
    <section className={cn(ProjectConfig.layoutWidth, commmonClasses, className)} id={id}>
      {children}
    </section>
  )
}

export default LayoutContainer
