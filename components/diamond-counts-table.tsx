"use client"

import * as React from "react"
import {
  type ColumnDef,
  type ColumnFiltersState,
  type SortingState,
  type VisibilityState,
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
} from "@tanstack/react-table"
import { ArrowUpDown, ChevronDown } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Input } from "@/components/ui/input"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"

export type DiamondCount = {
  id: string
  name: string
  username: string
  availableCount: number
  creditLimit: number
  perDiamondRate: number
  userType: string
  advanceStatus: "ACTIVE" | "DEACTIVE"
  isActive: "ACTIVE" | "DEACTIVE"
  createdDate: string
}

const data: DiamondCount[] = [
  {
    id: "1",
    name: "Harsh",
    username: "HarshRoyal",
    availableCount: 27319742,
    creditLimit: 0,
    perDiamondRate: 0.0,
    userType: "USER",
    advanceStatus: "ACTIVE",
    isActive: "ACTIVE",
    createdDate: "2026-01-30",
  },
  {
    id: "2",
    name: "Akash Jaiswal",
    username: "Akash0701",
    availableCount: 21639420,
    creditLimit: 0,
    perDiamondRate: 0.0,
    userType: "USER",
    advanceStatus: "DEACTIVE",
    isActive: "ACTIVE",
    createdDate: "2026-01-23",
  },
  {
    id: "3",
    name: "Deepak Anil",
    username: "DeepakKumar1690",
    availableCount: 17391355,
    creditLimit: 0,
    perDiamondRate: 0.0,
    userType: "USER",
    advanceStatus: "DEACTIVE",
    isActive: "ACTIVE",
    createdDate: "2025-12-30",
  },
  {
    id: "4",
    name: "Tinku",
    username: "Tinku516",
    availableCount: 11538533,
    creditLimit: 0,
    perDiamondRate: 1.27,
    userType: "USER",
    advanceStatus: "DEACTIVE",
    isActive: "ACTIVE",
    createdDate: "2025-12-25",
  },
  {
    id: "5",
    name: "Nikhil",
    username: "Nikhilkeshari549",
    availableCount: 11148640,
    creditLimit: 0,
    perDiamondRate: 0.0,
    userType: "USER",
    advanceStatus: "DEACTIVE",
    isActive: "ACTIVE",
    createdDate: "2025-12-20",
  },
  {
    id: "6",
    name: "JXN",
    username: "jxn8624",
    availableCount: 9479792,
    creditLimit: 0,
    perDiamondRate: 0.0,
    userType: "USER",
    advanceStatus: "DEACTIVE",
    isActive: "ACTIVE",
    createdDate: "2025-12-15",
  },
  {
    id: "7",
    name: "Sultan",
    username: "Sultan",
    availableCount: 8149928,
    creditLimit: 0,
    perDiamondRate: 1.275,
    userType: "USER",
    advanceStatus: "DEACTIVE",
    isActive: "ACTIVE",
    createdDate: "2025-12-10",
  },
  {
    id: "8",
    name: "Ninja",
    username: "Ninja177",
    availableCount: 7730626,
    creditLimit: 0,
    perDiamondRate: 0.0,
    userType: "USER",
    advanceStatus: "DEACTIVE",
    isActive: "ACTIVE",
    createdDate: "2025-12-05",
  },
  {
    id: "9",
    name: "Shree Ram",
    username: "ShreeRam",
    availableCount: 7161200,
    creditLimit: 0,
    perDiamondRate: 0.0,
    userType: "USER",
    advanceStatus: "DEACTIVE",
    isActive: "ACTIVE",
    createdDate: "2025-11-30",
  },
  {
    id: "10",
    name: "NR Agency",
    username: "NRLiveAgency",
    availableCount: 6596886,
    creditLimit: 0,
    perDiamondRate: 0.0,
    userType: "USER",
    advanceStatus: "DEACTIVE",
    isActive: "ACTIVE",
    createdDate: "2025-11-25",
  },
]

const getStatusColor = (status: string) => {
  return status === "ACTIVE"
    ? "bg-green-100 text-green-800"
    : "bg-red-100 text-red-800"
}

export const columns: ColumnDef<DiamondCount>[] = [
  {
    accessorKey: "name",
    header: ({ column }) => (
      <Button
        variant="ghost"
        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        className="h-8 p-0"
      >
        Name
        <ArrowUpDown className="ml-2 h-4 w-4" />
      </Button>
    ),
    cell: ({ row }) => <div className="font-medium">{row.getValue("name")}</div>,
  },
  {
    accessorKey: "username",
    header: ({ column }) => (
      <Button
        variant="ghost"
        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        className="h-8 p-0"
      >
        Username
        <ArrowUpDown className="ml-2 h-4 w-4" />
      </Button>
    ),
    cell: ({ row }) => <div>{row.getValue("username")}</div>,
  },
  {
    accessorKey: "availableCount",
    header: ({ column }) => (
      <Button
        variant="ghost"
        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        className="h-8 p-0"
      >
        Available Count
        <ArrowUpDown className="ml-2 h-4 w-4" />
      </Button>
    ),
    cell: ({ row }) => (
      <div className="text-right">{(row.getValue("availableCount") as number).toLocaleString("en-IN")}</div>
    ),
  },
  {
    accessorKey: "creditLimit",
    header: ({ column }) => (
      <Button
        variant="ghost"
        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        className="h-8 p-0"
      >
        Credit Limit
        <ArrowUpDown className="ml-2 h-4 w-4" />
      </Button>
    ),
    cell: ({ row }) => <div>{row.getValue("creditLimit")}</div>,
  },
  {
    accessorKey: "perDiamondRate",
    header: ({ column }) => (
      <Button
        variant="ghost"
        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        className="h-8 p-0"
      >
        Per Diamond Rate
        <ArrowUpDown className="ml-2 h-4 w-4" />
      </Button>
    ),
    cell: ({ row }) => (
      <div>{(row.getValue("perDiamondRate") as number).toFixed(4)}</div>
    ),
  },
  {
    accessorKey: "userType",
    header: "User Type",
    cell: ({ row }) => <div>{row.getValue("userType")}</div>,
  },
  {
    accessorKey: "advanceStatus",
    header: "Advance Status",
    cell: ({ row }) => {
      const status = row.getValue("advanceStatus") as string
      return <Badge className={getStatusColor(status)}>{status}</Badge>
    },
  },
  {
    accessorKey: "isActive",
    header: "Active",
    cell: ({ row }) => {
      const status = row.getValue("isActive") as string
      return <Badge className={getStatusColor(status)}>{status}</Badge>
    },
  },
]

export function DiamondCountsTable() {
  const [sorting, setSorting] = React.useState<SortingState>([])
  const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>([])
  const [columnVisibility, setColumnVisibility] = React.useState<VisibilityState>({})
  const [rowSelection, setRowSelection] = React.useState({})

  const table = useReactTable({
    data,
    columns,
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    onColumnVisibilityChange: setColumnVisibility,
    onRowSelectionChange: setRowSelection,
    state: {
      sorting,
      columnFilters,
      columnVisibility,
      rowSelection,
    },
  })

  return (
    <div className="flex flex-col h-full w-full space-y-4 sm:space-y-6 min-h-0 min-w-0">
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2 sm:gap-4 shrink-0 px-1">
        <Input
          placeholder="Search users..."
          value={(table.getColumn("name")?.getFilterValue() as string) ?? ""}
          onChange={(event) => table.getColumn("name")?.setFilterValue(event.target.value)}
          className="w-full sm:max-w-sm"
        />
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" className="w-full sm:w-auto gap-2">
              Columns <ChevronDown className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            {table
              .getAllColumns()
              .filter((column) => column.getCanHide())
              .map((column) => (
                <DropdownMenuCheckboxItem
                  key={column.id}
                  className="capitalize"
                  checked={column.getIsVisible()}
                  onCheckedChange={(value) => column.toggleVisibility(!!value)}
                >
                  {column.id}
                </DropdownMenuCheckboxItem>
              ))}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      <div className="rounded-md border flex-1 min-h-0 min-w-0 overflow-auto relative">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              {table.getHeaderGroups().map((headerGroup) => (
                <TableRow key={headerGroup.id}>
                  {headerGroup.headers.map((header) => (
                    <TableHead 
                      key={header.id} 
                      className={`bg-muted/50 ${header.id === "perDiamondRate" ? "w-[1%] whitespace-nowrap" : "whitespace-nowrap"}`}
                    >
                      {header.isPlaceholder
                        ? null
                        : flexRender(header.column.columnDef.header, header.getContext())}
                    </TableHead>
                  ))}
                </TableRow>
              ))}
            </TableHeader>
            <TableBody>
              {table.getRowModel().rows?.length ? (
                table.getRowModel().rows.map((row) => (
                  <TableRow key={row.id}>
                    {row.getVisibleCells().map((cell) => (
                      <TableCell 
                        key={cell.id}
                        className={cell.column.id === "perDiamondRate" ? "w-[1%] whitespace-nowrap" : "whitespace-nowrap"}
                      >
                        {flexRender(cell.column.columnDef.cell, cell.getContext())}
                      </TableCell>
                    ))}
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={columns.length} className="h-24 text-center">
                    No results.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4 shrink-0 px-1 pt-1">
        <div className="text-xs sm:text-sm text-muted-foreground">
          Showing {table.getRowModel().rows.length} row(s).
        </div>
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 w-full sm:w-auto">
          <Button
            variant="outline"
            size="sm"
            onClick={() => table.previousPage()}
            disabled={!table.getCanPreviousPage()}
            className="w-full sm:w-auto"
          >
            Previous
          </Button>
          <div className="flex items-center gap-1 overflow-x-auto pb-1 sm:pb-0">
            {Array.from({ length: table.getPageCount() }, (_, i) => i + 1).map((page) => (
              <Button
                key={page}
                variant={table.getState().pagination.pageIndex + 1 === page ? "default" : "outline"}
                size="sm"
                onClick={() => table.setPageIndex(page - 1)}
                className="flex-shrink-0"
              >
                {page}
              </Button>
            ))}
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={() => table.nextPage()}
            disabled={!table.getCanNextPage()}
            className="w-full sm:w-auto"
          >
            Next
          </Button>
        </div>
      </div>
    </div>
  )
}
