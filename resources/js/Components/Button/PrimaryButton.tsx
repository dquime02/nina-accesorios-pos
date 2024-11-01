import classNames from "classnames"

interface PrimaryButtonProps extends React.ComponentProps<'button'> {
  className?: string
  disabled?: boolean
  children: React.ReactNode
}

export default function PrimaryButton({ className, disabled, children, ...props }: PrimaryButtonProps) {
  return (
    <button
      {...props}
      disabled={disabled}
      className={classNames(
        "inline-flex items-center justify-center bg-blue-600 px-4 py-2 rounded text-white font-medium text-sm min-w-24 text-center",
        className,
        { "opacity-60": disabled },
        { "hover:bg-blue-800": !disabled }
      )}
    >
      {children}
    </button>
  )
}
