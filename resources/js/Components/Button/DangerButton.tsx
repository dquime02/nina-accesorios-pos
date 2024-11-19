import classNames from "classnames"

type DangerButtonProps = React.ComponentProps<'button'>

export default function DangerButton({ className, disabled, children, ...props }: DangerButtonProps) {
  return (
    <button
      {...props}
      disabled={disabled}
      className={classNames(
        "inline-flex items-center justify-center bg-red-600 px-4 py-2 rounded text-white font-medium text-sm min-w-24 text-center",
        className,
        { "opacity-60": disabled },
        { "hover:bg-red-800": !disabled }
      )}
    >
      {children}
    </button>
  )
}
