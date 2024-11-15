import Table, { ColumnsType } from "antd/es/table"
import { ChangeEvent, useState } from "react";
import TextInput from "@/Components/Form/TextInput";
import { router } from "@inertiajs/react";

interface TableSearchProps<T> {
  data: T[]
  columns: ColumnsType<T>
  detailsRoute: (record: T) => string
  filterFunction: (query: string) => T[]
}

export default function TableSearch<T>({ data, columns, detailsRoute, filterFunction }: TableSearchProps<T>) {
  const [dataFiltered, setDataFiltered] = useState<T[]>(data);
  const [query, setQuery] = useState<string>('')

  const handleBuscarInput = (e: ChangeEvent<HTMLInputElement>) => {
    const query: string = e.target.value
    setQuery(query)

    const filtered: T[] = filterFunction(query)

    setDataFiltered(filtered)
  }

  return (
    <div>
          <div className="px-5">
            <TextInput
              type="text"
              value={query}
              placeholder="Buscar..."
              onChange={handleBuscarInput}
            />
          </div>

          <div className="py-5">
            <Table
              columns={columns}
              dataSource={dataFiltered}
              rowKey='id'
              onRow={(record) => ({
                onClick: e => router.get(detailsRoute(record)),
                className: 'hover:cursor-pointer'
                })
              }
              onHeaderRow={r => ({
                className: 'text-lg'
              })}
            />
          </div>
        </div>
  )
}
