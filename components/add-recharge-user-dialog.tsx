"use client"

import * as React from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { Plus } from "lucide-react"

import { Button } from "@/components/ui/button"
import { DialogWrapper } from "@/components/dialog-wrapper"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

const formSchema = z.object({
  id: z.string().min(1, "Id is required"),
  rechargeType: z.string().min(1, "Recharge type is required"),
  rechargeAmt: z.string().min(1, "Recharge amount is required"),
})

export type RechargeUserFormData = z.infer<typeof formSchema>

interface AddRechargeUserDialogProps {
  onSubmit?: (data: RechargeUserFormData) => void
  open?: boolean
  onOpenChange?: (open: boolean) => void
  trigger?: React.ReactNode
}

export function AddRechargeUserDialog({
  onSubmit,
  open,
  onOpenChange,
  trigger,
}: AddRechargeUserDialogProps) {
  const [internalOpen, setInternalOpen] = React.useState(false)
  const isControlled = open !== undefined
  const isOpen = isControlled ? open : internalOpen

  const form = useForm<RechargeUserFormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      id: "",
      rechargeType: "RechargeDiamond",
      rechargeAmt: "",
    },
  })

  const handleOpenChange = (newOpen: boolean) => {
    if (!newOpen) {
      form.reset()
    }
    if (isControlled) {
      onOpenChange?.(newOpen)
    } else {
      setInternalOpen(newOpen)
    }
  }

  const handleSubmit = (data: RechargeUserFormData) => {
    if (onSubmit) {
      onSubmit(data)
    } else {
      console.log("Recharge submitted:", data)
      handleOpenChange(false)
    }
  }

  return (
    <DialogWrapper
      open={isOpen}
      onOpenChange={handleOpenChange}
      title="Add Recharge"
      trigger={
        trigger || (
          <Button variant="default" className="gap-2">
            <Plus className="h-4 w-4" />
            Add Recharge
          </Button>
        )
      }
    >
        <Form {...form}>
          <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="id"
              render={({ field }) => (
                <FormItem className="space-y-2">
                  <FormLabel className="font-bold">Id</FormLabel>
                  <FormControl>
                    <Input {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="rechargeType"
              render={({ field }) => (
                <FormItem className="space-y-2">
                  <FormLabel className="font-bold">Recharge Type</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select type" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="RechargeDiamond">RechargeDiamond</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="rechargeAmt"
              render={({ field }) => (
                <FormItem className="space-y-2">
                  <FormLabel className="font-bold">Recharge</FormLabel>
                  <FormControl>
                    <Input type="number" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <div className="flex flex-col-reverse sm:flex-row justify-end gap-2 sm:gap-3 pt-4">
              <Button type="button" variant="outline" onClick={() => handleOpenChange(false)}>Cancel</Button>
              <Button type="submit" className="bg-[#428bca] hover:bg-[#3071a9] text-white rounded-[4px]">Submit Recharge</Button>
            </div>
          </form>
        </Form>
    </DialogWrapper>
  )
}
