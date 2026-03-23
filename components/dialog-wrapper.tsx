import * as React from "react"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"

interface DialogWrapperProps {
  open?: boolean
  onOpenChange?: (open: boolean) => void
  trigger?: React.ReactNode
  title: string
  children: React.ReactNode
}

export function DialogWrapper({
  open,
  onOpenChange,
  trigger,
  title,
  children,
}: DialogWrapperProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      {trigger && <DialogTrigger asChild>{trigger}</DialogTrigger>}
      <DialogContent className="w-[95vw] sm:max-w-[700px] max-h-[90vh] overflow-y-auto border-t-4 border-t-[#428bca]">
        <DialogHeader className="border-b pb-4 mb-4 sticky top-0 bg-background z-10">
          <DialogTitle className="text-xl font-normal text-muted-foreground pt-2">
            {title}
          </DialogTitle>
        </DialogHeader>
        {children}
      </DialogContent>
    </Dialog>
  )
}
