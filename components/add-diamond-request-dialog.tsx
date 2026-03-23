"use client"

import * as React from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"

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
  amount: z.string().min(1, "Amount is required"),
  transactionNo: z.string().min(1, "Payment Transaction No. is required"),
  paymentType: z.string().min(1, "Payment type is required"),
  screenshot: z.any().optional(), // Real file handling would be needed for a backend
})

export type DiamondRequestFormData = z.infer<typeof formSchema>

interface AddDiamondRequestDialogProps {
  onSubmit?: (data: DiamondRequestFormData) => void
  open?: boolean
  onOpenChange?: (open: boolean) => void
  trigger?: React.ReactNode
}

export function AddDiamondRequestDialog({
  onSubmit,
  open,
  onOpenChange,
  trigger,
}: AddDiamondRequestDialogProps) {
  const [internalOpen, setInternalOpen] = React.useState(false)
  const isControlled = open !== undefined
  const isOpen = isControlled ? open : internalOpen

  const form = useForm<DiamondRequestFormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      amount: "0",
      transactionNo: "",
      paymentType: "",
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

  const handleSubmit = (data: DiamondRequestFormData) => {
    if (onSubmit) {
      onSubmit(data)
    } else {
      console.log("Diamond request submitted:", data)
      handleOpenChange(false)
    }
  }

  return (
    <DialogWrapper
      open={isOpen}
      onOpenChange={handleOpenChange}
      title="Request Diamond"
      trigger={
        trigger || (
          <Button className="bg-[#428bca] hover:bg-[#3071a9] text-white rounded-[4px]">
            Request Diamond
          </Button>
        )
      }
    >
        <Form {...form}>
          <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-6">
            <FormField
              control={form.control}
              name="amount"
              render={({ field }) => (
                <FormItem className="space-y-2">
                  <FormLabel className="font-bold">Amount*</FormLabel>
                  <FormControl>
                    <Input type="number" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            <FormField
              control={form.control}
              name="transactionNo"
              render={({ field }) => (
                <FormItem className="space-y-2">
                  <FormLabel className="font-bold">Payment Transaction No. (last 4 digit)*</FormLabel>
                  <FormControl>
                    <Input placeholder="Payment transaction number Last 4 digit" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="paymentType"
              render={({ field }) => (
                <FormItem className="space-y-2">
                  <FormLabel className="font-bold">Payment Type*</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="SELECT" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="upi">UPI</SelectItem>
                      <SelectItem value="netbanking">Netbanking</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="screenshot"
              render={({ field }) => (
                <FormItem className="space-y-2">
                  <FormLabel className="font-bold block">Screen Shot of Transaction*</FormLabel>
                  <FormControl>
                    <Input 
                      type="file" 
                      className="w-fit"
                      onChange={(e) => field.onChange(e.target.files)} 
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="flex justify-start gap-2 pt-2">
              <Button type="submit" className="bg-[#428bca] hover:bg-[#3071a9] text-white rounded-[4px]">Submit</Button>
              <Button 
                type="button" 
                variant="outline" 
                onClick={() => handleOpenChange(false)}
                className="rounded-[4px]"
              >
                Back
              </Button>
            </div>
          </form>
        </Form>
    </DialogWrapper>
  )
}
