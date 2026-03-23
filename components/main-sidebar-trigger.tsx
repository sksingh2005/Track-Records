"use client"

import { useSidebar, SidebarTrigger } from "@/components/ui/sidebar"
import { motion, AnimatePresence } from "framer-motion"

export function MainSidebarTrigger() {
  const { state, isMobile } = useSidebar()
  const show = state === "collapsed" || isMobile

  return (
    <div className="absolute top-4 left-4 z-50">
      <AnimatePresence>
        {show && (
          <motion.div
            layoutId="sidebar-toggle"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
          >
            <SidebarTrigger className="h-8 w-8 shadow-sm bg-background border" />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
