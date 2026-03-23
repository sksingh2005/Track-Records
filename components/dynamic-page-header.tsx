"use client"

import { motion } from "framer-motion"
import type { ReactNode } from "react"
import { useSidebar } from "@/components/ui/sidebar"

export function DynamicPageHeader({ 
  title, 
  description,
  action
}: { 
  title: string; 
  description: string;
  action?: ReactNode;
}) {
  const { state, isMobile } = useSidebar()
  
  // Create space on the left for the floating trigger when the sidebar is closed.
  // The trigger takes about 3rem worth of width in the absolute container.
  const isCollapsed = state === "collapsed" || isMobile

  return (
    <motion.div
      initial={false}
      animate={{ paddingLeft: isCollapsed ? "3rem" : "0rem" }}
      transition={{ duration: 0.25, ease: "easeInOut" }}
      className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 sm:gap-0"
    >
      <div className="flex flex-col gap-2 sm:gap-0">
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">{title}</h1>
        <p className="text-sm sm:text-base text-muted-foreground">{description}</p>
      </div>
      {action && (
        <div className="w-full sm:w-auto shrink-0">
          {action}
        </div>
      )}
    </motion.div>
  )
}
