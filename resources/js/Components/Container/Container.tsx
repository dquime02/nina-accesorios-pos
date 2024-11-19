import classNames from "classnames";

type ContainerProps = React.ComponentProps<'div'>

export default function Container({ className, children, ...props }: ContainerProps) {
  return (
    <div className={classNames('max-w-4xl overflow-hidden bg-white rounded shadow', className)} {...props}>
      {children}
    </div>
  )
}
