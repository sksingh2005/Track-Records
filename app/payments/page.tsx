import { AddPaymentDialog } from "@/components/add-payment-dialog"
import { PaymentsTable } from "@/components/payments-table"
import { ScrollFadeIn } from "@/components/scroll-fade-in"
import { DynamicPageHeader } from "@/components/dynamic-page-header"

export default function PaymentsPage() {
  return (
    <div className="flex flex-col gap-6 sm:gap-8 w-full h-full min-w-0">
      <DynamicPageHeader 
        title="Payments" 
        description="Manage and track all payment transactions" 
        action={<AddPaymentDialog />}
      />

      <ScrollFadeIn className="flex flex-col flex-1 min-h-0">
        <PaymentsTable />
      </ScrollFadeIn>
    </div>
  )
}
