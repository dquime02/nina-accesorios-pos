import { ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight } from "lucide-react";

import TextInput from "@/Components/Form/TextInput";
import SelectInput from "@/Components/Form/SelectInput";
import { ColumnDef, flexRender, getCoreRowModel, useReactTable } from "@tanstack/react-table";
import classNames from "classnames";
import { Link } from "@inertiajs/react";

// const columns = useMemo<CustomColumnDef<Producto>[]>(() => [
//   {
//     header: 'Nombre',
//     accessorKey: 'nombre',
//   },
//   {
//     header: 'Descripcion',
//     accessorKey: 'descripcion'
//   },
//   {
//     header: 'Costo',
//     accessorKey: 'costo',
//     meta: {
//       className: 'text-center justify-center'
//     }
//   },
//   {
//     header: 'Precio',
//     accessorKey: 'precio',
//     meta: {
//       className: 'text-center justify-center'
//     }
//   },
//   {
//     header: 'Stock',
//     accessorKey: 'stock',
//     meta: {
//       className: 'text-center justify-center'
//     }
//   },
//   {
//     id: 'Acciones',
//     cell: () => (
//       <ChevronRight className="text-gray-500" />
//     )
//   }
// ], [])

interface CustomMeta {
  className?: string
}

export type CustomColumnDef<T> = ColumnDef<T, unknown> & {
  meta?: CustomMeta
}

interface TanstackTableProps<T extends object> {
  data: T[]
  columns: CustomColumnDef<T>[]
  getRowDetailsUrl?: (row: T) => string
}

export default function TanstackTable<T extends object>({ data, columns, getRowDetailsUrl }: TanstackTableProps<T>) {
  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel()
  })

  return (
    <div className="w-full">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              {table.getHeaderGroups().map(headerGroup => (
                <tr key={headerGroup.id}>
                  {headerGroup.headers.map(header => (
                    <th
                      key={header.id}
                      className={classNames("px-4 py-4 border-t border-b text-left bg-gray-100", (header.column.columnDef.meta as CustomMeta)?.className)}
                    >
                      {flexRender(
                        header.column.columnDef.header,
                        header.getContext()
                      )}
                    </th>
                  ))}
                </tr>
              ))}
            </thead>
            <tbody>
              {data?.length === 0 && (
              <tr>
                <td
                  className="px-6 py-24 border-b text-center"
                  colSpan={columns.length}
                >
                  No se encontraron registros.
                </td>
              </tr>
            )}
            {data?.length > 0 && (
              <>
                {table.getRowModel().rows.map(row => (
                  <tr
                    key={row.id}
                    className="hover:bg-gray-100"
                  >
                    {row.getVisibleCells().map(cell => (
                      <td
                        key={cell.id}
                        className="border-b"
                      >
                        <Link
                          href={getRowDetailsUrl?.(row.original) as string}
                          className={classNames("flex items-center px-4 py-4", (cell.column.columnDef.meta as CustomMeta)?.className)}
                        >
                          {flexRender(cell.column.columnDef.cell, cell.getContext())}
                        </Link>
                      </td>
                    ))}
                  </tr>
                ))}
              </>
            )}
            </tbody>
            {data.length > 0 && (
              <tfoot className='border-b'>
                <tr>
                  <td
                    className='bg-gray-100 font-normal text-left text-sm px-6 py-4'
                    colSpan={columns.length}
                  >
                    {data.length} resultados
                  </td>
                </tr>
              </tfoot>
              )}
          </table>
        </div>

        <footer className="flex flex-col md:flex-row p-3 md:p-5 justify-between items-center text-sm">
          <div className="flex gap-2 flex-col md:flex-row md:gap-4">
            <div className="flex items-center justify-center gap-1">
              <button
                  className={`border rounded p-1`}
                  // onClick={() => tabla.firstPage()}
                  // disabled={!tabla.getCanPreviousPage()}
              >
                  <ChevronsLeft size={18} />
              </button>

              <button
                  className={`border rounded p-1`}
                  // onClick={() => tabla.previousPage()}
                  // disabled={!tabla.getCanPreviousPage()}
              >
                  <ChevronLeft size={18} />
              </button>

              <button
                  className={`border rounded p-1`}
                  // onClick={() => tabla.nextPage()}
                  // disabled={!tabla.getCanNextPage()}
              >
                  <ChevronRight size={18} />
              </button>

              <button
                  className={`border rounded p-1 `}
                  // onClick={() => tabla.lastPage()}
                  // disabled={!tabla.getCanNextPage()}
              >
                  <ChevronsRight size={18} />
              </button>
            </div>

            <div className="flex items-center gap-2">
              <span className="flex items-center gap-1">
                  <div>Página</div>

                  <strong>
                    1 de 10
                      {/* {tabla.getState().pagination.pageIndex + 1} de{' '}
                      {tabla.getPageCount().toLocaleString()} */}
                  </strong>
              </span>

              <span className="flex flex-col md:flex-row items-center gap-1">
                  | Ir a la página:
                  <TextInput
                      type="number"
                      // defaultValue={tabla.getState().pagination.pageIndex + 1}
                      // onChange={e => {
                      //     const page = e.target.value ? Number(e.target.value) - 1 : 0
                      //     tabla.setPageIndex(page)
                      // }}
                      className="border p-1 rounded max-w-16"
                  />
              </span>
            </div>
          </div>
        </footer>
      </div>
  )
}
