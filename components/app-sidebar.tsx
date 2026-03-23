"use client"

import { BarChart3, Wallet, Phone, Users, Gem, ChevronLeft, Coins, Diamond } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
  SidebarTrigger,
  useSidebar,
} from "@/components/ui/sidebar"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { usePathname } from "next/navigation"

const menuItems = [
  {
    title: "Payments",
    url: "/payments",
    icon: Wallet,
  },
  {
    title: "Recharges",
    url: "/recharges",
    icon: Phone,
  },
  {
    title: "Users",
    url: "/users",
    icon: Users,
  },
  {
    title: "Diamond Available Counts",
    url: "/diamond-counts",
    icon: Gem,
  },
  {
    title: "Recharge User",
    url: "/recharge-user",
    icon: Coins,
  },
  {
    title: "Diamond Requests",
    url: "/diamond-request",
    icon: Diamond,
  },
]

export function AppSidebar() {
  const pathname = usePathname()
  const { state, isMobile } = useSidebar()
  const showTrigger = state === "expanded" && !isMobile

  return (
    <Sidebar variant="inset" collapsible="offcanvas">
      <SidebarHeader className="flex flex-row items-center justify-between p-4 px-6 md:px-6 h-[72px]">
        <div className="flex items-center gap-2 flex-1 transition-opacity duration-300 md:group-data-[state=collapsed]:opacity-0">
          <div className="flex shrink-0 h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <BarChart3 className="h-4 w-4" />
          </div>
          <span className="text-lg font-semibold truncate">Sales CRM</span>
        </div>
        <div className="w-8 h-8 flex items-center justify-center -mr-1">
          <AnimatePresence>
            {showTrigger && (
              <motion.div
                layoutId="sidebar-toggle"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.25, ease: "easeInOut" }}
              >
                <SidebarTrigger />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              {menuItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild isActive={pathname === item.url}>
                    <Link href={item.url}>
                      <item.icon className="h-4 w-4" />
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter className="p-4">
        <div className="flex items-center gap-3">
          <Avatar className="h-8 w-8 shrink-0">
            <AvatarImage
              src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face"
              alt="John Doe"
              className="object-cover"
            />
            <AvatarFallback>JD</AvatarFallback>
          </Avatar>
          <div className="flex flex-col">
            <span className="text-sm font-medium">John Doe</span>
            <span className="text-xs text-muted-foreground">Sales Manager</span>
          </div>
        </div>
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  )
}
