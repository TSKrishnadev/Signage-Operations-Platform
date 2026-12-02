'use client'

import React from "react"
import Link from 'next/link'
import { DataTable } from '@/components/dashboard/data-table'
import { StatusBadge } from '@/components/dashboard/status-badge'
import { Button } from '@/components/ui/button'
import { ClickableId } from '@/components/ui/clickable-id'
import type { Customer } from '@/lib/supabase'
import { Mail, Phone, MapPin, Building2 } from 'lucide-react'

const columns = [
  {
    key: 'id',
    header: 'Customer ID',
    sortable: true,
    cell: (customer: Customer) => (
      <ClickableId id={customer.id} />
    ),
  },
  {
    key: 'name',
    header: 'Customer',
    sortable: true,
    cell: (customer: Customer) => (
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-muted text-sm font-medium">
          {customer.name.charAt(0)}
        </div>
        <div>
          <Link
            href={`/customers/${customer.id}`}
            className="font-medium hover:underline"
          >
            {customer.name}
          </Link>
          <p className="text-sm text-muted-foreground">
            {customer.address || 'Customer'}
          </p>
        </div>
      </div>
    ),
  },
  {
    key: 'city',
    header: 'Location',
    sortable: true,
    cell: (customer: Customer) => (
      <div className="flex items-center gap-1 text-muted-foreground">
        <MapPin className="h-3.5 w-3.5" />
        {customer.city || 'N/A'}
      </div>
    ),
  },
  {
    key: 'email',
    header: 'Contact',
    cell: (customer: Customer) => (
      <div className="space-y-1">
        <div className="flex items-center gap-1 text-sm">
          <Mail className="h-3.5 w-3.5 text-muted-foreground" />
          <a href={`mailto:${customer.email}`} className="hover:underline">
            {customer.email}
          </a>
        </div>
        <div className="flex items-center gap-1 text-sm text-muted-foreground">
          <Phone className="h-3.5 w-3.5" />
          {customer.phone || 'N/A'}
        </div>
      </div>
    ),
  },
  {
    key: 'priority',
    header: 'Priority',
    sortable: true,
    cell: (customer: Customer) => (
      <StatusBadge status={customer.priority || 'medium'} />
    ),
  },
  {
    key: 'actions',
    header: '',
    cell: (customer: Customer) => (
      <Button variant="ghost" size="sm" asChild>
        <Link href={`/customers/${customer.id}`}>View</Link>
      </Button>
    ),
  },
] as const

interface CustomersTableProps {
  customers: Customer[]
}

export function CustomersTable({ customers }: CustomersTableProps) {
  return (
    <DataTable
      data={customers}
      columns={columns as any}
      searchKey="name"
      searchPlaceholder="Search customers..."
    />
  )
}

