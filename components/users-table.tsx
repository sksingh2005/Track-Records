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
import { UserDialog, type UserFormData } from "./add-user-dialog"

export type User = {
  id: string
  name: string
  username: string
  password: string
  deviceAvailableCount: number
  deviceUniqueId: string
  creditLimit: number
  perDiamondRate: number
  userType: string
  emailId: string
  advanceStatus: string
  isActive: boolean
  createdDate: string
  modifiedDate: string
}

const data: User[] = [
  {
    id: "1",
    name: "Shiv",
    username: "Shivshakti",
    password: "Shiv50531@##",
    deviceAvailableCount: 0,
    deviceUniqueId: "0",
    creditLimit: 0,
    perDiamondRate: 0.0,
    userType: "USER",
    emailId: "tj49860@gmail.com",
    advanceStatus: "Yes",
    isActive: true,
    createdDate: "1/30/2026 5:57:07 PM",
    modifiedDate: "1/30/2026 5:57:07 PM",
  },
  {
    id: "2",
    name: "Mohan",
    username: "Mohan",
    password: "Kumar7621@@#",
    deviceAvailableCount: 900,
    deviceUniqueId: "0",
    creditLimit: 0,
    perDiamondRate: 0.0,
    userType: "USER",
    emailId: ".",
    advanceStatus: "Yes",
    isActive: true,
    createdDate: "1/23/2026 11:52:05 AM",
    modifiedDate: "1/23/2026 11:52:05 AM",
  },
  {
    id: "3",
    name: "Sadik",
    username: "Sadik",
    password: "Sadik@5181#&#6#&#9",
    deviceAvailableCount: 0,
    deviceUniqueId: "0",
    creditLimit: 0,
    perDiamondRate: 0.0,
    userType: "USER",
    emailId: "Olapartytomar.com",
    advanceStatus: "No",
    isActive: true,
    createdDate: "12/30/2025 1:43:19 AM",
    modifiedDate: "12/30/2025 1:43:19 AM",
  },
  {
    id: "4",
    name: "Navya",
    username: "Navya",
    password: "Navya0911@&",
    deviceAvailableCount: 76,
    deviceUniqueId: "0",
    creditLimit: 0,
    perDiamondRate: 0.0,
    userType: "USER",
    emailId: "Navya",
    advanceStatus: "Yes",
    isActive: true,
    createdDate: "12/7/2025 12:41:50 PM",
    modifiedDate: "12/7/2025 12:41:50 PM",
  },
  {
    id: "5",
    name: "Pandit",
    username: "Pandit",
    password: "Pandit@#%@36789",
    deviceAvailableCount: 73807,
    deviceUniqueId: "0",
    creditLimit: 0,
    perDiamondRate: 0.0,
    userType: "USER",
    emailId: "Jitu18cse@gmail.com",
    advanceStatus: "No",
    isActive: true,
    createdDate: "11/26/2025 2:01:10 AM",
    modifiedDate: "11/26/2025 2:01:10 AM",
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

export const columns: ColumnDef<User>[] = [
  {
    accessorKey: "name",
    header: ({ column }) => (
      <Button
        variant="ghost"
        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        className="p-0 h-auto hover:bg-transparent"
      >
        Name
        <ArrowUpDown className="ml-2 h-4 w-4" />
      </Button>
    ),
    cell: ({ row }) => <div className="text-sm">{row.getValue("name")}</div>,
  },
  {
    accessorKey: "username",
    header: "Username",
    cell: ({ row }) => <div className="text-sm">{row.getValue("username")}</div>,
  },
  {
    accessorKey: "password",
    header: "Password",
    cell: ({ row }) => (
      <div className="text-sm truncate max-w-[120px]" title={row.getValue("password")}>
        {row.getValue("password")}
      </div>
    ),
  },
  {
    accessorKey: "deviceAvailableCount",
    header: () => <div className="w-16 whitespace-normal leading-tight">Device<br/>Count</div>,
    cell: ({ row }) => (
      <div className="text-sm">{row.getValue("deviceAvailableCount")}</div>
    ),
  },
  {
    accessorKey: "deviceUniqueId",
    header: "Device ID",
    cell: ({ row }) => <div className="text-sm">{row.getValue("deviceUniqueId")}</div>,
  },
  {
    accessorKey: "creditLimit",
    header: () => <div className="w-16 whitespace-normal leading-tight">Credit<br/>Limit</div>,
    cell: ({ row }) => (
      <div className="text-sm">{row.getValue("creditLimit")}</div>
    ),
  },
  {
    accessorKey: "perDiamondRate",
    header: () => <div className="w-16 whitespace-normal leading-tight">Diamond<br/>Rate</div>,
    cell: ({ row }) => (
      <div className="text-sm">{row.getValue("perDiamondRate")}</div>
    ),
  },
  {
    accessorKey: "userType",
    header: "User Type",
    cell: ({ row }) => <div className="text-sm">{row.getValue("userType")}</div>,
  },
  {
    accessorKey: "emailId",
    header: "Email",
    cell: ({ row }) => (
      <div className="text-sm truncate max-w-[150px]" title={row.getValue("emailId")}>
        {row.getValue("emailId")}
      </div>
    ),
  },
  {
    accessorKey: "advanceStatus",
    header: () => <div className="w-[70px] whitespace-normal leading-tight">Advance<br/>Status</div>,
    cell: ({ row }) => <div className="text-sm">{row.getValue("advanceStatus")}</div>,
  },
  {
    accessorKey: "isActive",
    header: "Active",
    cell: ({ row }) => (
      <Checkbox
        checked={row.getValue("isActive")}
        disabled
        aria-label="Is active"
      />
    ),
  },
  {
    accessorKey: "createdDate",
    header: "Created Date",
    cell: ({ row }) => renderDate(row.getValue("createdDate")),
  },
  {
    accessorKey: "modifiedDate",
    header: "Modified Date",
    cell: ({ row }) => renderDate(row.getValue("modifiedDate")),
  },
  {
    id: "actions",
    enableHiding: false,
    cell: ({ row }) => {
      const user = row.original
      const [editOpen, setEditOpen] = React.useState(false)

      const editData: UserFormData = {
        name: user.name,
        username: user.username,
        password: user.password,
        deviceUniqueId: user.deviceUniqueId,
        creditLimit: user.creditLimit.toString(),
        perDiamondRate: user.perDiamondRate.toString(),
        advanceStatus: user.advanceStatus,
        emailId: user.emailId,
        userType: user.userType,
        isActive: user.isActive ? "Active" : "Inactive",
      }

      const handleEditSubmit = (data: UserFormData) => {
        console.log("User updated:", { id: user.id, ...data })
        setEditOpen(false)
      }

      return (
        <UserDialog
          mode="edit"
          initialData={editData}
          onSubmit={handleEditSubmit}
          open={editOpen}
          onOpenChange={setEditOpen}
          trigger={
            <Button variant="default" size="sm" className="h-9 gap-2">
              <Edit2 className="h-4 w-4" />
              Edit User
            </Button>
          }
        />
      )
    },
  },
]

export function UsersTable() {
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
    initialState: {
      pagination: {
        pageSize: 10,
      },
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
            <Button variant="outline" className="gap-2 w-full sm:w-auto">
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
                {headerGroup.headers.map((header) => {
                  return (
                    <TableHead 
                      key={header.id} 
                      className={`whitespace-nowrap ${header.id === "perDiamondRate" ? "w-[1%]" : ""}`}
                    >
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
                <TableRow
                  key={row.id}
                  data-state={row.getIsSelected() && "selected"}
                  className="text-sm"
                >
                  {row.getVisibleCells().map((cell) => (
                    <TableCell 
                      key={cell.id} 
                      className={`whitespace-nowrap ${cell.column.id === "perDiamondRate" ? "w-[1%]" : ""}`}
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
