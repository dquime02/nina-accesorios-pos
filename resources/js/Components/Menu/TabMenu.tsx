import TabItem from "@/Components/Menu/TabItem"

export interface TabElement {
  link: string
  children: React.ReactNode
}

interface TabMenuProps {
  links: TabElement[]
}

export default function TabMenu ({ links }: TabMenuProps) {
  return (
    <nav className="flex w-full gap-2 mb-6 bg-gray-300 rounded p-1 overflow-auto">
      {links.map((link, i) => (
        <TabItem
          key={i}
          link={link.link}
        >
          {link.children}
        </TabItem>
      ))}
    </nav>
  )
}
