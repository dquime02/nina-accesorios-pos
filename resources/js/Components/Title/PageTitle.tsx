import classNames from "classnames"

type H1Props = React.ComponentProps<'h1'>

export default function PageTitle({ className, children, ...props }: H1Props) {
  return (
    <h1
        className={classNames('text-2xl font-bold py-2', className)}
      {...props}
    >{children}</h1>
  )
}
