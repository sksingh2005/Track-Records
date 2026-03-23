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

const RECHARGED_BY = [
  "Test",
  "KGF",
  "Anil",
  "Shree Ram",
  "Sumeer Singh",
  "Tripathi",
  "Tinku",
  "Rinku Anil",
]

const RECHARGE_TYPES = ["RechargeDiamond", "RechargeGold", "RechargeCredit"]

const RECHARGE_STATUSES = ["Pending", "Success", "Failed", "In Progress"]

const PURCHASE_NOBILITY = ["None", "Silver", "Gold", "Platinum", "Diamond"]

export type RechargeFormData = {
  rechargedBy: string
  olaUsername: string
  rechargeType: string
  rechargeAmount: string
  purchaseNobility: string
  rechargeStatus: string
}

interface RechargeDialogProps {
  mode: "add" | "edit"
  initialData?: RechargeFormData
  onSubmit: (data: RechargeFormData) => void
  open?: boolean
  onOpenChange?: (open: boolean) => void
  trigger?: React.ReactNode
}

export function RechargeDialog({
  mode = "add",
  initialData,
  onSubmit,
  open: controlledOpen,
  onOpenChange: controlledOnOpenChange,
  trigger,
}: RechargeDialogProps) {
  const [uncontrolledOpen, setUncontrolledOpen] = React.useState(false)
  const isControlled = controlledOpen !== undefined
  const open = isControlled ? controlledOpen : uncontrolledOpen
  const setOpen = isControlled ? controlledOnOpenChange || (() => {}) : setUncontrolledOpen

  const defaultFormData: RechargeFormData = {
    rechargedBy: "",
    olaUsername: "",
    rechargeType: "",
    rechargeAmount: "",
    purchaseNobility: "",
    rechargeStatus: "",
  }

  const [formData, setFormData] = React.useState<RechargeFormData>(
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

  const title = mode === "add" ? "Add New Recharge" : "Edit Recharge"
  const description = mode === "add"
    ? "Fill in the recharge details below. All fields are required."
    : "Update the recharge details below."
  const submitButtonText = mode === "add" ? "Add Recharge" : "Save Changes"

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
        <div className="px-6 pb-6 pt-2">
          <p className="text-sm text-muted-foreground pb-4">{description}</p>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="space-y-2">
              <Label htmlFor="rechargedBy">Recharged By</Label>
              <Select
                value={formData.rechargedBy}
                onValueChange={(value) => handleSelectChange("rechargedBy", value)}
              >
                <SelectTrigger id="rechargedBy">
                  <SelectValue placeholder="Select user" />
                </SelectTrigger>
                <SelectContent>
                  {RECHARGED_BY.map((user) => (
                    <SelectItem key={user} value={user}>
                      {user}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="olaUsername">Ola Username</Label>
              <Input
                id="olaUsername"
                name="olaUsername"
                type="text"
                placeholder="Enter Ola username"
                value={formData.olaUsername}
                onChange={handleInputChange}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="rechargeType">Recharge Type</Label>
              <Select
                value={formData.rechargeType}
                onValueChange={(value) => handleSelectChange("rechargeType", value)}
              >
                <SelectTrigger id="rechargeType">
                  <SelectValue placeholder="Select recharge type" />
                </SelectTrigger>
                <SelectContent>
                  {RECHARGE_TYPES.map((type) => (
                    <SelectItem key={type} value={type}>
                      {type}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="rechargeAmount">Recharge Amount</Label>
              <Input
                id="rechargeAmount"
                name="rechargeAmount"
                type="number"
                placeholder="Enter amount"
                value={formData.rechargeAmount}
                onChange={handleInputChange}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="purchaseNobility">Purchase Nobility</Label>
              <Select
                value={formData.purchaseNobility}
                onValueChange={(value) => handleSelectChange("purchaseNobility", value)}
              >
                <SelectTrigger id="purchaseNobility">
                  <SelectValue placeholder="Select nobility level" />
                </SelectTrigger>
                <SelectContent>
                  {PURCHASE_NOBILITY.map((nobility) => (
                    <SelectItem key={nobility} value={nobility}>
                      {nobility}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="rechargeStatus">Recharge Status</Label>
              <Select
                value={formData.rechargeStatus}
                onValueChange={(value) => handleSelectChange("rechargeStatus", value)}
              >
                <SelectTrigger id="rechargeStatus">
                  <SelectValue placeholder="Select status" />
                </SelectTrigger>
                <SelectContent>
                  {RECHARGE_STATUSES.map((status) => (
                    <SelectItem key={status} value={status}>
                      {status}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            </div>
            
            <div className="flex flex-col-reverse sm:flex-row justify-end gap-3 pt-6 mt-4 border-t border-white/5">
              <Button
                type="button"
                variant="ghost"
                onClick={() => setOpen(false)}
                className="w-full sm:w-28"
              >
                Cancel
              </Button>
              <Button type="submit" className="w-full sm:w-36 rounded-full shadow-lg shadow-primary/20 transition-all hover:scale-[1.02]">
                {submitButtonText}
              </Button>
            </div>
          </form>
        </div>
    </DialogWrapper>
  )
}

export function AddRechargeDialog() {
  const handleSubmit = (data: RechargeFormData) => {
    console.log("Recharge added:", data)
  }

  return (
    <RechargeDialog
      mode="add"
      onSubmit={handleSubmit}
    />
  )
}
