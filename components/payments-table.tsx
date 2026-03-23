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
import { ArrowUpDown, ChevronDown, Edit2 } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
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
import { PaymentDialog, type PaymentFormData } from "./add-payment-dialog"

export type Payment = {
  id: string
  user: string
  diamondCount: number
  oldValue: number
  transferredAmount: number
  transactionId: string
  paymentDate: string
  modifiedDate: string
  status: "Pending" | "Completed" | "Due" | "Failed" | "In Progress"
}

const data: Payment[] = [
  {
    id: "44148",
    user: "Tripathi",
    diamondCount: 0,
    oldValue: 0,
    transferredAmount: 0,
    transactionId: "Due",
    paymentDate: "03-02-2026 22:23:51",
    modifiedDate: "03-02-2026 22:24:09",
    status: "Pending",
  },
  {
    id: "44147",
    user: "Test",
    diamondCount: 1000000,
    oldValue: 5000,
    transferredAmount: 0,
    transactionId: "Due",
    paymentDate: "03-02-2026 22:14:01",
    modifiedDate: "03-02-2026 22:14:48",
    status: "Completed",
  },
  {
    id: "44146",
    user: "Test",
    diamondCount: 2000000,
    oldValue: 10000,
    transferredAmount: 0,
    transactionId: "due",
    paymentDate: "03-02-2026 21:57:17",
    modifiedDate: "03-02-2026 21:57:17",
    status: "Due",
  },
  {
    id: "44145",
    user: "Test",
    diamondCount: 2000000,
    oldValue: 10000,
    transferredAmount: 0,
    transactionId: "ddue",
    paymentDate: "03-02-2026 00:07:33",
    modifiedDate: "03-02-2026 00:07:33",
    status: "In Progress",
  },
  {
    id: "44144",
    user: "Test",
    diamondCount: 20000,
    oldValue: 4000000,
    transferredAmount: 0,
    transactionId: "Due",
    paymentDate: "31-01-2026 21:49:59",
    modifiedDate: "31-01-2026 21:49:59",
    status: "Completed",
  },
  {
    id: "44143",
    user: "Test",
    diamondCount: 10000,
    oldValue: 2000000,
    transferredAmount: 0,
    transactionId: "test123",
    paymentDate: "31-01-2026 21:41:31",
    modifiedDate: "31-01-2026 21:41:31",
    status: "Due",
  },
  {
    id: "44142",
    user: "Tripathi",
    diamondCount: 3000000,
    oldValue: 0,
    transferredAmount: 0,
    transactionId: "Due",
    paymentDate: "30-01-2026 19:45:41",
    modifiedDate: "30-01-2026 19:45:41",
    status: "Failed",
  },
  {
    id: "44141",
    user: "Abhi",
    diamondCount: 20000000,
    oldValue: 0,
    transferredAmount: 0,
    transactionId: "0",
    paymentDate: "30-01-2026 19:34:30",
    modifiedDate: "30-01-2026 19:34:30",
    status: "Pending",
  },
  {
    id: "44140",
    user: "Abhi",
    diamondCount: 40000000,
    oldValue: 0,
    transferredAmount: 0,
    transactionId: "0",
    paymentDate: "30-01-2026 19:21:35",
    modifiedDate: "30-01-2026 19:21:35",
    status: "Completed",
  },
  {
    id: "44139",
    user: "Mukesh Anil",
    diamondCount: 2000000,
    oldValue: 0,
    transferredAmount: 0,
    transactionId: "Due",
    paymentDate: "30-01-2026 19:18:10",
    modifiedDate: "30-01-2026 19:18:10",
    status: "Due",
  },
]

const renderDate = (dateString: string) => {
  if (!dateString || dateString === "-") return <div className="text-sm text-muted-foreground">-</div>
  const parts = dateString.split(" ")
  if (parts.length >= 2) {
    const date = parts[0]
    const time = parts.slice(1).join(" ")
    return (
      <div className="flex flex-col">
        <span className="text-sm">{date}</span>
        <span className="text-[11px] text-muted-foreground font-medium">{time}</span>
      </div>
    )
  }
  return <div className="text-sm">{dateString}</div>
}

export const columns: ColumnDef<Payment>[] = [
  {
    accessorKey: "id",
    header: ({ column }) => (
      <Button
        variant="ghost"
        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
      >
        ID
        <ArrowUpDown className="ml-2 h-4 w-4" />
      </Button>
    ),
    cell: ({ row }) => <div className="font-medium">{row.getValue("id")}</div>,
  },
  {
    accessorKey: "user",
    header: ({ column }) => (
      <Button
        variant="ghost"
        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
      >
        User
        <ArrowUpDown className="ml-2 h-4 w-4" />
      </Button>
    ),
    cell: ({ row }) => <div>{row.getValue("user")}</div>,
  },
  {
    accessorKey: "diamondCount",
    header: ({ column }) => (
      <Button
        variant="ghost"
        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        className="p-0 h-auto hover:bg-transparent justify-start w-[70px] whitespace-normal leading-tight text-left"
      >
        Diamond<br/>Count
        <ArrowUpDown className="ml-2 h-4 w-4 shrink-0" />
      </Button>
    ),
    cell: ({ row }) => {
      const count = Number.parseFloat(row.getValue("diamondCount"))
      return (
        <div className="font-medium">
          {new Intl.NumberFormat("en-US").format(count)}
        </div>
      )
    },
  },
  {
    accessorKey: "oldValue",
    header: ({ column }) => (
      <Button
        variant="ghost"
        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        className="p-0 h-auto hover:bg-transparent justify-start w-[50px] whitespace-normal leading-tight text-left"
      >
        Old<br/>Value
        <ArrowUpDown className="ml-2 h-4 w-4 shrink-0" />
      </Button>
    ),
    cell: ({ row }) => {
      const amount = Number.parseFloat(row.getValue("oldValue"))
      return (
        <div className="font-medium">
          {new Intl.NumberFormat("en-US").format(amount)}
        </div>
      )
    },
  },
  {
    accessorKey: "transferredAmount",
    header: ({ column }) => (
      <Button
        variant="ghost"
        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        className="p-0 h-auto hover:bg-transparent justify-start w-[90px] whitespace-normal leading-tight text-left"
      >
        Transferred<br/>Amount
        <ArrowUpDown className="ml-2 h-4 w-4 shrink-0" />
      </Button>
    ),
    cell: ({ row }) => {
      const amount = Number.parseFloat(row.getValue("transferredAmount"))
      return (
        <div className="font-medium">
          {new Intl.NumberFormat("en-US").format(amount)}
        </div>
      )
    },
  },
  {
    accessorKey: "transactionId",
    header: "Transaction ID",
    cell: ({ row }) => <div>{row.getValue("transactionId")}</div>,
  },
  {
    accessorKey: "paymentDate",
    header: ({ column }) => (
      <Button
        variant="ghost"
        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        className="p-0 h-auto hover:bg-transparent justify-start w-[80px] whitespace-normal leading-tight text-left"
      >
        Payment<br/>Date
        <ArrowUpDown className="ml-2 h-4 w-4 shrink-0" />
      </Button>
    ),
    cell: ({ row }) => renderDate(row.getValue("paymentDate")),
  },
  {
    accessorKey: "modifiedDate",
    header: ({ column }) => (
      <Button
        variant="ghost"
        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        className="p-0 h-auto hover:bg-transparent justify-start w-[80px] whitespace-normal leading-tight text-left"
      >
        Modified<br/>Date
        <ArrowUpDown className="ml-2 h-4 w-4 shrink-0" />
      </Button>
    ),
    cell: ({ row }) => renderDate(row.getValue("modifiedDate")),
  },

  {
    id: "actions",
    enableHiding: false,
    cell: ({ row }) => {
      const payment = row.original
      const [editOpen, setEditOpen] = React.useState(false)

      const editData: PaymentFormData = {
        user: payment.user,
        diamondCount: payment.diamondCount.toString(),
        transferredAmount: payment.transferredAmount.toString(),
        transactionId: payment.transactionId,
        requestStatus: payment.status,
        remarks: "",
      }

      const handleEditSubmit = (data: PaymentFormData) => {
        console.log("Payment updated:", { id: payment.id, ...data })
        setEditOpen(false)
      }

      return (
        <PaymentDialog
          mode="edit"
          initialData={editData}
          onSubmit={handleEditSubmit}
          open={editOpen}
          onOpenChange={setEditOpen}
          trigger={
            <Button variant="default" size="sm" className="h-9 gap-2">
              <Edit2 className="h-4 w-4" />
              Edit Payment
            </Button>
          }
        />
      )
    },
  },
]

export function PaymentsTable() {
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
          placeholder="Search payments..."
          value={(table.getColumn("user")?.getFilterValue() as string) ?? ""}
          onChange={(event) => table.getColumn("user")?.setFilterValue(event.target.value)}
          className="w-full sm:max-w-sm"
        />
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline">
              Columns <ChevronDown className="ml-2 h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            {table
              .getAllColumns()
              .filter((column) => column.getCanHide())
              .map((column) => {
                return (
                  <DropdownMenuCheckboxItem
                    key={column.id}
                    className="capitalize"
                    checked={column.getIsVisible()}
                    onCheckedChange={(value) => column.toggleVisibility(!!value)}
                  >
                    {column.id}
                  </DropdownMenuCheckboxItem>
                )
              })}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
      <div className="rounded-lg border flex-1 min-h-0 min-w-0 overflow-auto relative">
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => {
                  return (
                    <TableHead key={header.id}>
                      {header.isPlaceholder
                        ? null
                        : flexRender(header.column.columnDef.header, header.getContext())}
                    </TableHead>
                  )
                })}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {table.getRowModel().rows?.length ? (
              table.getRowModel().rows.map((row) => (
                <TableRow key={row.id} data-state={row.getIsSelected() && "selected"}>
                  {row.getVisibleCells().map((cell) => (
                    <TableCell key={cell.id}>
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
