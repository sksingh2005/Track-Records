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
import { Input } from "@/components/ui/input"
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

export type RechargeUserData = {
  id: string
  username: string
  status: "Pending" | "Success" | "Failed"
  statusMessage: string
  rechargeAmt: number
  rechargeDate: string
  rechargeCompleteDate: string
}

const data: RechargeUserData[] = [
  { id: "13401", username: "", status: "Pending", statusMessage: "", rechargeAmt: 200, rechargeDate: "03-02-2026 21:54:52", rechargeCompleteDate: "" },
  { id: "13401", username: "Tomar", status: "Success", statusMessage: "", rechargeAmt: 400, rechargeDate: "25-01-2026 03:26:12", rechargeCompleteDate: "25-01-2026 03:26:20" },
  { id: "13401", username: "Minimum Recharge is 200", status: "Failed", statusMessage: "", rechargeAmt: 200, rechargeDate: "25-01-2026 03:25:57", rechargeCompleteDate: "25-01-2026 03:25:59" },
  { id: "2074367458", username: "bina", status: "Success", statusMessage: "", rechargeAmt: 18000, rechargeDate: "20-01-2026 01:24:22", rechargeCompleteDate: "20-01-2026 01:24:34" },
  { id: "2074367458", username: "bina", status: "Failed", statusMessage: "Knight/ Renewal/Total Diamond18,000", rechargeAmt: 18000, rechargeDate: "20-01-2026 00:36:04", rechargeCompleteDate: "20-01-2026 00:36:19" },
  { id: "13401", username: "Tomar", status: "Success", statusMessage: "", rechargeAmt: 400, rechargeDate: "20-01-2026 00:34:47", rechargeCompleteDate: "20-01-2026 00:35:33" },
  { id: "2074367458", username: "bina", status: "Success", statusMessage: "Successfully recharged", rechargeAmt: 90, rechargeDate: "07-01-2026 15:29:58", rechargeCompleteDate: "07-01-2026 15:30:25" },
  { id: "2074367458", username: "bina", status: "Failed", statusMessage: "Knight/ Renewal/Total Diamond18000", rechargeAmt: 260, rechargeDate: "07-01-2026 15:29:50", rechargeCompleteDate: "07-01-2026 15:30:01" },
  { id: "2074367458", username: "bina", status: "Failed", statusMessage: "Knight/ Renewal/Total Diamond18000", rechargeAmt: 260, rechargeDate: "07-01-2026 15:28:28", rechargeCompleteDate: "07-01-2026 15:29:10" },
  { id: "2074367458", username: "bina", status: "Failed", statusMessage: "", rechargeAmt: 260, rechargeDate: "07-01-2026 15:26:39", rechargeCompleteDate: "07-01-2026 15:28:43" },
]

export const columns: ColumnDef<RechargeUserData>[] = [
  {
    accessorKey: "id",
    header: "Id",
    cell: ({ row }) => <div className="font-medium">{row.getValue("id")}</div>,
  },
  {
    accessorKey: "username",
    header: "Username",
    cell: ({ row }) => <div>{row.getValue("username")}</div>,
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => {
      const status = row.getValue("status") as string
      let bgColor = "bg-gray-100 text-gray-800"
      if (status === "Success") bgColor = "bg-[#28a745] text-white"
      if (status === "Failed") bgColor = "bg-[#d9534f] text-white"
      if (status === "Pending") bgColor = "bg-[#f0ad4e] text-white"

      return (
        <span className={`px-2 py-1 rounded text-xs font-semibold ${bgColor}`}>
          {status}
        </span>
      )
    },
  },
  {
    accessorKey: "statusMessage",
    header: "StatusMessage",
    cell: ({ row }) => <div>{row.getValue("statusMessage")}</div>,
  },
  {
    accessorKey: "rechargeAmt",
    header: "Recharge Amt",
    cell: ({ row }) => <div>{row.getValue("rechargeAmt")}</div>,
  },
  {
    accessorKey: "rechargeDate",
    header: "Recharge Date",
    cell: ({ row }) => <div>{row.getValue("rechargeDate")}</div>,
  },
  {
    accessorKey: "rechargeCompleteDate",
    header: "Recharge Complete Date",
    cell: ({ row }) => <div>{row.getValue("rechargeCompleteDate")}</div>,
  },
]

export function RechargeUserTable() {
  const [sorting, setSorting] = React.useState<SortingState>([])
  const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>([])
  const [columnVisibility, setColumnVisibility] = React.useState<VisibilityState>({})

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
    state: {
      sorting,
      columnFilters,
      columnVisibility,
    },
  })

  return (
    <div className="flex flex-col h-full w-full space-y-4 sm:space-y-6 min-h-0 min-w-0">
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2 sm:gap-4 shrink-0 px-1">
        <Input
          placeholder="Filter by Id..."
          value={(table.getColumn("id")?.getFilterValue() as string) ?? ""}
          onChange={(event) => table.getColumn("id")?.setFilterValue(event.target.value)}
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
                      className="whitespace-nowrap bg-muted/50 text-xs sm:text-sm"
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
                        className="whitespace-nowrap text-xs sm:text-sm"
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
