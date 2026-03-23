"use client"

import * as React from "react"
import { Button } from "@/components/ui/button"
import { DialogWrapper } from "@/components/dialog-wrapper"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Plus, Edit2 } from "lucide-react"

const ADVANCE_STATUS_OPTIONS = ["Yes", "No"]
const USER_TYPE_OPTIONS = ["USER", "ADMIN", "MODERATOR"]
const IS_ACTIVE_OPTIONS = ["Active", "Inactive"]

export type UserFormData = {
  name: string
  username: string
  password: string
  deviceUniqueId: string
  creditLimit: string
  perDiamondRate: string
  advanceStatus: string
  emailId: string
  userType: string
  isActive: string
}

interface UserDialogProps {
  mode: "add" | "edit"
  initialData?: UserFormData
  onSubmit: (data: UserFormData) => void
  open?: boolean
  onOpenChange?: (open: boolean) => void
  trigger?: React.ReactNode
}

export function UserDialog({
  mode = "add",
  initialData,
  onSubmit,
  open: controlledOpen,
  onOpenChange: controlledOnOpenChange,
  trigger,
}: UserDialogProps) {
  const [uncontrolledOpen, setUncontrolledOpen] = React.useState(false)
  const isControlled = controlledOpen !== undefined
  const open = isControlled ? controlledOpen : uncontrolledOpen
  const setOpen = isControlled ? controlledOnOpenChange || (() => {}) : setUncontrolledOpen

  const defaultFormData: UserFormData = {
    name: "",
    username: "",
    password: "",
    deviceUniqueId: "",
    creditLimit: "",
    perDiamondRate: "",
    advanceStatus: "",
    emailId: "",
    userType: "",
    isActive: "",
  }

  const [formData, setFormData] = React.useState<UserFormData>(
    initialData || defaultFormData
  )

  React.useEffect(() => {
    if (initialData && open) {
      setFormData(initialData)
    } else if (!initialData && open && mode === "add") {
      setFormData(defaultFormData)
    }
  }, [open, initialData, mode])

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSelectChange = (name: string, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSubmit(formData)
    if (!isControlled) {
      setFormData(defaultFormData)
      setUncontrolledOpen(false)
    }
  }

  const title = mode === "add" ? "Add New User" : "Edit User"
  const description = mode === "add" 
    ? "Fill in the user details below. All fields are required."
    : "Update the user details below."
  const submitButtonText = mode === "add" ? "Create User" : "Save Changes"

  const defaultTrigger = (
    <Button className="gap-2">
      <Plus className="h-4 w-4" />
      {title}
    </Button>
  )

  return (
    <DialogWrapper
      open={open}
      onOpenChange={setOpen}
      title={title}
      trigger={trigger || defaultTrigger}
    >
        <p className="text-sm text-muted-foreground pb-4">{description}</p>
        <form onSubmit={handleSubmit} className="space-y-4 pb-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="name">Name</Label>
              <Input
                id="name"
                name="name"
                type="text"
                placeholder="Enter full name"
                value={formData.name}
                onChange={handleInputChange}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="username">Username</Label>
              <Input
                id="username"
                name="username"
                type="text"
                placeholder="Enter username"
                value={formData.username}
                onChange={handleInputChange}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                name="password"
                type="password"
                placeholder="Enter password"
                value={formData.password}
                onChange={handleInputChange}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="deviceUniqueId">Device Unique ID</Label>
              <Input
                id="deviceUniqueId"
                name="deviceUniqueId"
                type="text"
                placeholder="Enter device ID"
                value={formData.deviceUniqueId}
                onChange={handleInputChange}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="creditLimit">Credit Limit</Label>
              <Input
                id="creditLimit"
                name="creditLimit"
                type="number"
                placeholder="Enter credit limit"
                value={formData.creditLimit}
                onChange={handleInputChange}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="perDiamondRate">Per Diamond Rate</Label>
              <Input
                id="perDiamondRate"
                name="perDiamondRate"
                type="number"
                step="0.0001"
                placeholder="Enter rate"
                value={formData.perDiamondRate}
                onChange={handleInputChange}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="advanceStatus">Advance Status</Label>
              <Select
                value={formData.advanceStatus}
                onValueChange={(value) => handleSelectChange("advanceStatus", value)}
              >
                <SelectTrigger id="advanceStatus">
                  <SelectValue placeholder="Select status" />
                </SelectTrigger>
                <SelectContent>
                  {ADVANCE_STATUS_OPTIONS.map((status) => (
                    <SelectItem key={status} value={status}>
                      {status}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="emailId">Email ID</Label>
              <Input
                id="emailId"
                name="emailId"
                type="email"
                placeholder="Enter email"
                value={formData.emailId}
                onChange={handleInputChange}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="userType">User Type</Label>
              <Select
                value={formData.userType}
                onValueChange={(value) => handleSelectChange("userType", value)}
              >
                <SelectTrigger id="userType">
                  <SelectValue placeholder="Select type" />
                </SelectTrigger>
                <SelectContent>
                  {USER_TYPE_OPTIONS.map((type) => (
                    <SelectItem key={type} value={type}>
                      {type}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="isActive">Is Active</Label>
              <Select
                value={formData.isActive}
                onValueChange={(value) => handleSelectChange("isActive", value)}
              >
                <SelectTrigger id="isActive">
                  <SelectValue placeholder="Select status" />
                </SelectTrigger>
                <SelectContent>
                  {IS_ACTIVE_OPTIONS.map((option) => (
                    <SelectItem key={option} value={option}>
                      {option}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="flex flex-col-reverse sm:flex-row justify-end gap-2 sm:gap-3 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => setOpen(false)}
              className="w-full sm:w-auto"
            >
              Cancel
            </Button>
            <Button type="submit" className="w-full sm:w-auto">{submitButtonText}</Button>
          </div>
        </form>
    </DialogWrapper>
  )
}

export function AddUserDialog() {
  const handleSubmit = (data: UserFormData) => {
    console.log("User added:", data)
  }

  return (
    <UserDialog
      mode="add"
      onSubmit={handleSubmit}
    />
  )
}
