'use client'

import React from "react"

import { SidebarProvider, SidebarInset } from '@/components/ui/sidebar'
import { AppSidebar } from './app-sidebar'
import { DashboardHeader } from './dashboard-header'

interface DashboardShellProps {
  children: React.ReactNode
  title: string
  breadcrumbs?: { label: string; href?: string }[]
  action?: React.ReactNode
}

export function DashboardShell({ children, title, breadcrumbs, action }: DashboardShellProps) {
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <DashboardHeader title={title} breadcrumbs={breadcrumbs} action={action} />
        <main className="flex-1 overflow-auto p-4 lg:p-6">
          {children}
        </main>
      </SidebarInset>
    </SidebarProvider>
  )
}
