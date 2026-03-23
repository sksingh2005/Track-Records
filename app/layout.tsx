import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/app-sidebar"
import { Toaster } from "@/components/ui/toaster"
import { MainSidebarTrigger } from "@/components/main-sidebar-trigger"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Sales CRM - Dashboard",
  description: "Modern Sales CRM Interface",
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <SidebarProvider>
          <AppSidebar />
          <SidebarInset className="min-w-0 flex-1 overflow-hidden relative transition-all duration-300 ease-in-out">
            <MainSidebarTrigger />
            <main className="flex-1 overflow-x-hidden overflow-y-auto p-4 sm:p-6 md:p-8 relative">{children}</main>
          </SidebarInset>
        </SidebarProvider>
        <Toaster />
      </body>
    </html>
  )
}
