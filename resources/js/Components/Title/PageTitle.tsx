import clsx from "clsx"

type H1Props = React.ComponentProps<'h1'>

export default function PageTitle({ className, children, ...props }: H1Props) {
  return (
    <h1
      className={clsx('mb-8 text-3xl font-bold', className)}
      {...props}
    >{children}</h1>
  )
}
