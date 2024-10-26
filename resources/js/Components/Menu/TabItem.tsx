import { isActiveLink } from "@/utils"
import { Link } from "@inertiajs/react"
import classNames from "classnames"

interface TabItemProps {
  children: React.ReactNode
  link: string
}

export default function TabItem({ link, children }: TabItemProps) {
  return (
    <div className={classNames(
        'flex items-center justify-center w-full min-w-40 transition-colors duration-300 py-2 px-3 md:p-1 rounded', {
          'bg-white font-medium shadow' : isActiveLink(link),
          'text-gray-600' : !isActiveLink(link),
        }
      )}
    >
      <Link href={route(link)} className="text-center">
          {children}
      </Link>
    </div>
  )
}
