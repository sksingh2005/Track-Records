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
import { ChevronDown } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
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

export type DiamondRequestData = {
  id: string
  requestDate: string
  requestStatus: "APPROVED" | "PENDING" | "REJECTED"
  diamondCount: number
  amount: number
  paymentType: string
  transactionId: string
  paymentScreenshot: string
}

const data: DiamondRequestData[] = [
  { id: "1", requestDate: "03-02-2026 22:14:01", requestStatus: "APPROVED", diamondCount: 1000000, amount: 0, paymentType: "", transactionId: "Due", paymentScreenshot: "No File" },
  { id: "2", requestDate: "03-02-2026 21:57:17", requestStatus: "APPROVED", diamondCount: 2000000, amount: 0, paymentType: "", transactionId: "due", paymentScreenshot: "No File" },
  { id: "3", requestDate: "03-02-2026 00:07:33", requestStatus: "APPROVED", diamondCount: 2000000, amount: 0, paymentType: "", transactionId: "ddue", paymentScreenshot: "No File" },
  { id: "4", requestDate: "31-01-2026 21:49:59", requestStatus: "APPROVED", diamondCount: 20000, amount: 0, paymentType: "", transactionId: "Due", paymentScreenshot: "No File" },
  { id: "5", requestDate: "31-01-2026 21:41:31", requestStatus: "APPROVED", diamondCount: 10000, amount: 0, paymentType: "", transactionId: "test123", paymentScreenshot: "No File" },
  { id: "6", requestDate: "25-01-2026 03:27:08", requestStatus: "APPROVED", diamondCount: 1, amount: 0, paymentType: "", transactionId: "Due", paymentScreenshot: "No File" },
  { id: "7", requestDate: "29-06-2025 17:17:54", requestStatus: "APPROVED", diamondCount: 1000000, amount: 0, paymentType: "", transactionId: "Due", paymentScreenshot: "No File" },
  { id: "8", requestDate: "02-03-2025 18:24:33", requestStatus: "APPROVED", diamondCount: 20000, amount: 0, paymentType: "", transactionId: "Due", paymentScreenshot: "No File" },
  { id: "9", requestDate: "09-12-2024 21:21:22", requestStatus: "APPROVED", diamondCount: 55000, amount: 0, paymentType: "", transactionId: "Due", paymentScreenshot: "No File" },
  { id: "10", requestDate: "23-11-2024 23:44:09", requestStatus: "APPROVED", diamondCount: 5000, amount: 0, paymentType: "", transactionId: "Test", paymentScreenshot: "No File" },
]

export const columns: ColumnDef<DiamondRequestData>[] = [
  {
    accessorKey: "requestDate",
    header: "Request Date",
    cell: ({ row }) => <div>{row.getValue("requestDate")}</div>,
  },
  {
    accessorKey: "requestStatus",
    header: "Request Status",
    cell: ({ row }) => {
      const status = row.getValue("requestStatus") as string
      let bgColor = "bg-gray-100 text-gray-800"
      if (status === "APPROVED") bgColor = "bg-[#00a65a] text-white"
      if (status === "REJECTED") bgColor = "bg-[#d9534f] text-white"
      if (status === "PENDING") bgColor = "bg-[#f0ad4e] text-white"

      return (
        <span className={`px-2 py-1 rounded text-xs font-semibold ${bgColor}`}>
          {status}
        </span>
      )
    },
  },
  {
    accessorKey: "diamondCount",
    header: "Diamond Count",
    cell: ({ row }) => <div>{row.getValue("diamondCount")}</div>,
  },
  {
    accessorKey: "amount",
    header: "Amount",
    cell: ({ row }) => <div>{row.getValue("amount")}</div>,
  },
  {
    accessorKey: "paymentType",
    header: "Payment Type",
    cell: ({ row }) => <div>{row.getValue("paymentType")}</div>,
  },
  {
    accessorKey: "transactionId",
    header: "Transaction Id",
    cell: ({ row }) => <div>{row.getValue("transactionId")}</div>,
  },
  {
    accessorKey: "paymentScreenshot",
    header: "Payment Screenshot",
    cell: ({ row }) => <div>{row.getValue("paymentScreenshot")}</div>,
  },
]

export function DiamondRequestTable() {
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
    initialState: {
      pagination: {
        pageSize: 10,
      },
    },
  })

  return (
    <div className="flex flex-col h-full w-full space-y-4 sm:space-y-6 min-h-0 min-w-0">
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2 sm:gap-4 shrink-0 px-1">
        <div className="flex items-center space-x-2 text-sm text-muted-foreground w-full sm:w-auto">
          <span>Show</span>
          <Select
            value={`${table.getState().pagination.pageSize}`}
            onValueChange={(value) => {
              table.setPageSize(Number(value))
            }}
          >
            <SelectTrigger className="h-8 w-[70px]">
              <SelectValue placeholder={table.getState().pagination.pageSize} />
            </SelectTrigger>
            <SelectContent side="top">
              {[10, 25, 50, 100].map((pageSize) => (
                <SelectItem key={pageSize} value={`${pageSize}`}>
                  {pageSize}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <span>entries</span>
        </div>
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
          Showing {table.getState().pagination.pageIndex * table.getState().pagination.pageSize + 1} to{" "}
          {Math.min(
            (table.getState().pagination.pageIndex + 1) * table.getState().pagination.pageSize,
            table.getFilteredRowModel().rows.length
          )}{" "}
          of {table.getFilteredRowModel().rows.length} entries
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
