import classNames from "classnames"

interface OutlineButtonProps extends React.ComponentProps<'button'> {
  className?: string
  disabled?: boolean
  children: React.ReactNode
}

export default function OutlineButton({ className, disabled, children, ...props }: OutlineButtonProps) {
  return (
    <button
      {...props}
      disabled={disabled}
      className={classNames(
        "inline-flex items-center justify-center border border-gray-300 px-4 py-2 rounded font-medium text-sm text-gray-600 min-w-24",
        className,
        { "opacity-60": disabled },
        { "hover:bg-gray-100 hover:text-gray-800": !disabled }
      )}
    >
      {children}
    </button>
  )
}
