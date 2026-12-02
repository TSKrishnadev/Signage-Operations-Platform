'use client'

import { DataTable } from '@/components/dashboard/data-table'
import { StatusBadge } from '@/components/dashboard/status-badge'
import { format, isFuture, isPast, isToday } from 'date-fns'
import { Calendar } from 'lucide-react'
import Link from 'next/link'

const columns = [
  {
    key: 'signage_type',
    header: 'Signage Type',
    cell: (installation: any) => (
      <div className="space-y-1">
        <Link
          href={`/installations/${installation.id}`}
          className="font-medium hover:underline"
        >
          {installation.signage_type || 'Installation'}
        </Link>
        <p className="text-sm text-muted-foreground">ID: {installation.id?.slice(0, 8)}</p>
      </div>
    ),
  },
  {
    key: 'location',
    header: 'Location',
    cell: (installation: any) => (
      <div className="space-y-1">
        <p className="font-medium">{installation.location || 'Location TBD'}</p>
        <p className="text-sm text-muted-foreground">{installation.dimensions || 'N/A'}</p>
      </div>
    ),
  },
  {
    key: 'scheduled_date',
    header: 'Scheduled',
    sortable: true,
    cell: (installation: any) => {
      if (!installation.scheduled_date) return <span className="text-muted-foreground">TBD</span>
      
      const date = new Date(installation.scheduled_date)
      const isOverdue =
        installation.status !== 'completed' &&
        installation.status !== 'cancelled' &&
        isPast(date)
      const isUpcoming = isToday(date) || (isFuture(date) && installation.status === 'scheduled')
      return (
        <div className="space-y-1">
          <div className="flex items-center gap-1.5">
            <Calendar className="h-3.5 w-3.5 text-muted-foreground" />
            <span className={isUpcoming ? 'font-medium' : ''}>
              {format(date, 'MMM d, yyyy')}
            </span>
          </div>
          {isOverdue && (
            <span className="text-xs text-rose-600 font-medium">Overdue</span>
          )}
          {isToday(date) && (
            <span className="text-xs text-sky-600 font-medium">Today</span>
          )}
        </div>
      )
    },
  },
  {
    key: 'status',
    header: 'Status',
    sortable: true,
    cell: (installation: any) => <StatusBadge status={installation.status} />,
  },
  {
    key: 'actions',
    header: '',
    cell: (installation: any) => (
      <Link href={`/installations/${installation.id}`} className="text-sm text-blue-600 hover:underline">
        View Details
      </Link>
    ),
  },
]

interface InstallationsTableProps {
  data: any[]
}

export function InstallationsTable({ data }: InstallationsTableProps) {
  return (
    <DataTable
      data={data}
      columns={columns}
      searchKey="location"
      searchPlaceholder="Search by location..."
    />
  )
}
