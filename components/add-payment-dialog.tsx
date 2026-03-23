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
import { Textarea } from "@/components/ui/textarea"
import { Plus, Edit2 } from "lucide-react"

const USERS = [
  "Aayush",
  "Abhi",
  "Abhi Pandit",
  "Abhishek New",
  "Adeeb",
  "Tripathi",
  "Test",
  "Mukesh Anil",
]

const PAYMENT_STATUSES = ["Pending", "Completed", "Due", "Failed", "In Progress"]

export type PaymentFormData = {
  user: string
  diamondCount: string
  transferredAmount: string
  transactionId: string
  requestStatus: string
  remarks: string
}

interface PaymentDialogProps {
  mode: "add" | "edit"
  initialData?: PaymentFormData
  onSubmit: (data: PaymentFormData) => void
  open?: boolean
  onOpenChange?: (open: boolean) => void
  trigger?: React.ReactNode
}

export function PaymentDialog({
  mode = "add",
  initialData,
  onSubmit,
  open: controlledOpen,
  onOpenChange: controlledOnOpenChange,
  trigger,
}: PaymentDialogProps) {
  const [uncontrolledOpen, setUncontrolledOpen] = React.useState(false)
  const isControlled = controlledOpen !== undefined
  const open = isControlled ? controlledOpen : uncontrolledOpen
  const setOpen = isControlled ? controlledOnOpenChange || (() => {}) : setUncontrolledOpen

  const defaultFormData: PaymentFormData = {
    user: "",
    diamondCount: "",
    transferredAmount: "",
    transactionId: "",
    requestStatus: "",
    remarks: "",
  }

  const [formData, setFormData] = React.useState<PaymentFormData>(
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
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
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

  const title = mode === "add" ? "Add New Payment" : "Edit Payment"
  const description = mode === "add" 
    ? "Fill in the payment details below. All fields are required."
    : "Update the payment details below."
  const submitButtonText = mode === "add" ? "Add Payment" : "Save Changes"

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
            <Label htmlFor="user">User</Label>
            <Select
              value={formData.user}
              onValueChange={(value) => handleSelectChange("user", value)}
            >
              <SelectTrigger id="user">
                <SelectValue placeholder="Select a user" />
              </SelectTrigger>
              <SelectContent>
                {USERS.map((user) => (
                  <SelectItem key={user} value={user}>
                    {user}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="diamondCount">Diamond Count</Label>
            <Input
              id="diamondCount"
              name="diamondCount"
              type="number"
              placeholder="Enter diamond count"
              value={formData.diamondCount}
              onChange={handleInputChange}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="transferredAmount">Transferred Amount</Label>
            <Input
              id="transferredAmount"
              name="transferredAmount"
              type="number"
              placeholder="Enter amount"
              value={formData.transferredAmount}
              onChange={handleInputChange}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="transactionId">Transaction ID</Label>
            <Input
              id="transactionId"
              name="transactionId"
              type="text"
              placeholder="Enter transaction ID"
              value={formData.transactionId}
              onChange={handleInputChange}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="requestStatus">Request Status</Label>
            <Select
              value={formData.requestStatus}
              onValueChange={(value) => handleSelectChange("requestStatus", value)}
            >
              <SelectTrigger id="requestStatus">
                <SelectValue placeholder="Select payment status" />
              </SelectTrigger>
              <SelectContent>
                {PAYMENT_STATUSES.map((status) => (
                  <SelectItem key={status} value={status}>
                    {status}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2 col-span-1 sm:col-span-2">
            <Label htmlFor="remarks">Remarks</Label>
            <Textarea
              id="remarks"
              name="remarks"
              placeholder="Enter any remarks"
              value={formData.remarks}
              onChange={handleInputChange}
              className="resize-none"
              rows={3}
            />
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

export function AddPaymentDialog() {
  const handleSubmit = (data: PaymentFormData) => {
    console.log("Payment added:", data)
  }

  return (
    <PaymentDialog
      mode="add"
      onSubmit={handleSubmit}
    />
  )
}
