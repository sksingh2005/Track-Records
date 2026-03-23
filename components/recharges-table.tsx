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
import { RechargeDialog, type RechargeFormData } from "./add-recharge-dialog"

export type Recharge = {
  id: string
  rechargedBy: string
  olaUsername: string
  rechargeType: string
  rechargeAmount: number
  purchaseNobility: string
  rechargeStatus: "Pending" | "Success" | "Failed" | "In Progress"
  rechargeDate: string
  statusUpdateDate: string
}

const getStatusColor = (status: Recharge["rechargeStatus"]) => {
  const colors = {
    Pending: "bg-yellow-100 text-yellow-800",
    Success: "bg-green-100 text-green-800",
    Failed: "bg-red-100 text-red-800",
    "In Progress": "bg-blue-100 text-blue-800",
  }
  return colors[status]
}

const getStatusBadgeColor = (status: string) => {
  switch (status) {
    case "Pending":
      return "bg-yellow-500 hover:bg-yellow-600"
    case "Success":
      return "bg-green-500 hover:bg-green-600"
    case "Failed":
      return "bg-red-500 hover:bg-red-600"
    default:
      return "bg-gray-500 hover:bg-gray-600"
  }
}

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

const columns: ColumnDef<Recharge>[] = [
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
    cell: ({ row }) => (
      <div className="font-medium text-sm">{row.getValue("id")}</div>
    ),
  },
  {
    accessorKey: "rechargedBy",
    header: ({ column }) => (
      <Button
        variant="ghost"
        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        className="p-0 h-auto hover:bg-transparent justify-start w-[80px] whitespace-normal leading-tight text-left"
      >
        Recharged<br/>By
        <ArrowUpDown className="ml-2 h-4 w-4 shrink-0" />
      </Button>
    ),
    cell: ({ row }) => <div className="text-sm">{row.getValue("rechargedBy")}</div>,
  },
  {
    accessorKey: "olaUsername",
    header: "Ola Username",
    cell: ({ row }) => (
      <div className="text-sm truncate max-w-[150px]">{row.getValue("olaUsername") || "-"}</div>
    ),
  },
  {
    accessorKey: "rechargeType",
    header: "Recharge Type",
    cell: ({ row }) => <div className="text-sm">{row.getValue("rechargeType")}</div>,
  },
  {
    accessorKey: "rechargeAmount",
    header: ({ column }) => (
      <Button
        variant="ghost"
        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        className="p-0 h-auto hover:bg-transparent justify-start w-[70px] whitespace-normal leading-tight text-left"
      >
        Amount
        <ArrowUpDown className="ml-2 h-4 w-4 shrink-0" />
      </Button>
    ),
    cell: ({ row }) => (
      <div className="text-sm font-medium">{row.getValue("rechargeAmount")}</div>
    ),
  },
  {
    accessorKey: "purchaseNobility",
    header: "Nobility",
    cell: ({ row }) => <div className="text-sm">{row.getValue("purchaseNobility")}</div>,
  },
  {
    accessorKey: "rechargeStatus",
    header: "Status",
    cell: ({ row }) => {
      const status = row.getValue("rechargeStatus") as Recharge["rechargeStatus"]
      return <Badge className={getStatusColor(status)}>{status}</Badge>
    },
  },
  {
    accessorKey: "rechargeDate",
    header: () => <div className="w-[70px] whitespace-normal leading-tight">Recharge<br/>Date</div>,
    cell: ({ row }) => renderDate(row.getValue("rechargeDate")),
  },
  {
    accessorKey: "statusUpdateDate",
    header: () => <div className="w-[80px] whitespace-normal leading-tight">Status Update<br/>Date</div>,
    cell: ({ row }) => renderDate(row.getValue("statusUpdateDate")),
  },
  {
    id: "actions",
    header: "Recharge Status Actions",
    enableHiding: false,
    cell: ({ row }) => {
      const recharge = row.original
      const [editOpen, setEditOpen] = React.useState(false)

      const editData: RechargeFormData = {
        rechargedBy: recharge.rechargedBy,
        olaUsername: recharge.olaUsername,
        rechargeType: recharge.rechargeType,
        rechargeAmount: recharge.rechargeAmount.toString(),
        purchaseNobility: recharge.purchaseNobility,
        rechargeStatus: recharge.rechargeStatus,
      }

      const handleEditSubmit = (data: RechargeFormData) => {
        console.log("Recharge updated:", { id: recharge.id, ...data })
        setEditOpen(false)
      }

      return (
        <div className="flex items-center gap-2 min-w-[220px]">
          <Button variant="default" size="sm" className="h-7 text-xs px-2.5 bg-green-600 hover:bg-green-700">
            Success
          </Button>
          <Button variant="default" size="sm" className="h-7 text-xs px-2.5 bg-yellow-500 hover:bg-yellow-600 text-yellow-950">
            Pending
          </Button>
          <Button variant="default" size="sm" className="h-7 text-xs px-2.5 bg-red-600 hover:bg-red-700">
            Fail
          </Button>
          <RechargeDialog
            mode="edit"
            initialData={editData}
            onSubmit={handleEditSubmit}
            open={editOpen}
            onOpenChange={setEditOpen}
            trigger={
              <Button variant="outline" size="sm" className="h-7 w-7 p-0 shrink-0">
                <Edit2 className="h-3 w-3" />
                <span className="sr-only">Edit</span>
              </Button>
            }
          />
        </div>
      )
    },
  },
]

const sampleData: Recharge[] = [
  {
    id: "13401",
    rechargedBy: "Test",
    olaUsername: "",
    rechargeType: "RechargeDiamond",
    rechargeAmount: 200,
    purchaseNobility: "None",
    rechargeStatus: "Pending",
    rechargeDate: "03-02-2026 21:54:52",
    statusUpdateDate: "",
  },
  {
    id: "2034904841",
    rechargedBy: "KGF",
    olaUsername: "",
    rechargeType: "RechargeDiamond",
    rechargeAmount: 50000,
    purchaseNobility: "None",
    rechargeStatus: "Pending",
    rechargeDate: "30-01-2026 20:11:44",
    statusUpdateDate: "",
  },
  {
    id: "2018377968",
    rechargedBy: "Anil",
    olaUsername: "JAAT",
    rechargeType: "RechargeDiamond",
    rechargeAmount: 78000,
    purchaseNobility: "None",
    rechargeStatus: "Success",
    rechargeDate: "30-01-2026 20:11:27",
    statusUpdateDate: "30-01-2026 20:11:44",
  },
  {
    id: "2000844416",
    rechargedBy: "Shree Ram",
    olaUsername: "SmartyCat",
    rechargeType: "RechargeDiamond",
    rechargeAmount: 40000,
    purchaseNobility: "None",
    rechargeStatus: "Success",
    rechargeDate: "30-01-2026 20:11:22",
    statusUpdateDate: "30-01-2026 20:11:33",
  },
  {
    id: "2083236565",
    rechargedBy: "Sumeer Singh",
    olaUsername: "Sarkar",
    rechargeType: "RechargeDiamond",
    rechargeAmount: 69000,
    purchaseNobility: "None",
    rechargeStatus: "Success",
    rechargeDate: "30-01-2026 20:11:06",
    statusUpdateDate: "30-01-2026 20:11:25",
  },
  {
    id: "2065239854",
    rechargedBy: "Tripathi",
    olaUsername: "SHIBU",
    rechargeType: "RechargeDiamond",
    rechargeAmount: 34000,
    purchaseNobility: "None",
    rechargeStatus: "Success",
    rechargeDate: "30-01-2026 20:11:03",
    statusUpdateDate: "30-01-2026 20:11:17",
  },
  {
    id: "2075071543",
    rechargedBy: "Tinku",
    olaUsername: "SmileSmiley",
    rechargeType: "RechargeDiamond",
    rechargeAmount: 200000,
    purchaseNobility: "None",
    rechargeStatus: "Success",
    rechargeDate: "30-01-2026 20:10:57",
    statusUpdateDate: "30-01-2026 20:11:08",
  },
  {
    id: "2094784561",
    rechargedBy: "Rinku Anil",
    olaUsername: "Ziddi pagal",
    rechargeType: "RechargeDiamond",
    rechargeAmount: 22600,
    purchaseNobility: "None",
    rechargeStatus: "Success",
    rechargeDate: "30-01-2026 20:10:23",
    statusUpdateDate: "30-01-2026 20:10:32",
  },
]

export function RechargesTable() {
  const [sorting, setSorting] = React.useState<SortingState>([])
  const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>([])
  const [columnVisibility, setColumnVisibility] = React.useState<VisibilityState>({})
  const [rowSelection, setRowSelection] = React.useState({})

  const table = useReactTable({
    data: sampleData,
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
          placeholder="Search recharges..."
          value={(table.getColumn("rechargedBy")?.getFilterValue() as string) ?? ""}
          onChange={(event) =>
            table.getColumn("rechargedBy")?.setFilterValue(event.target.value)
          }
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
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <TableHead key={header.id} className="whitespace-nowrap">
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
                <TableRow key={row.id} data-state={row.getIsSelected() && "selected"}>
                  {row.getVisibleCells().map((cell) => (
                    <TableCell key={cell.id} className="text-sm">
                      {flexRender(cell.column.columnDef.cell, cell.getContext())}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={columns.length} className="h-24 text-center">
                  No recharges found.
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
