'use client'

import { DashboardShell } from '@/components/dashboard/dashboard-shell'
import { DataTable } from '@/components/dashboard/data-table'
import { StatusBadge } from '@/components/dashboard/status-badge'
import { AddMaintenanceDialog } from '@/components/dialogs/add-maintenance-dialog'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { getMaintenanceRequests } from '@/lib/api'
import { format, formatDistanceToNow } from 'date-fns'
import {
    AlertTriangle,
    CheckCircle,
    Clock,
    Plus,
    Wrench,
} from 'lucide-react'
import Link from 'next/link'
import { useEffect, useState } from 'react'

const columns = [
  {
    key: 'description',
    header: 'Issue',
    cell: (request: any) => (
      <div className="space-y-1 max-w-75">
        <p className="font-medium line-clamp-2">{request.description || 'No description'}</p>
        <p className="text-sm text-muted-foreground">
          ID: {request.id?.slice(0, 8)}
        </p>
      </div>
    ),
  },
  {
    key: 'installation_id',
    header: 'Installation',
    cell: (request: any) => (
      <span className="text-sm max-w-50 truncate block">
        {request.installation_id?.slice(0, 8) || 'N/A'}
      </span>
    ),
  },
  {
    key: 'priority',
    header: 'Priority',
    sortable: true,
    cell: (request: any) => (
      <StatusBadge status={request.priority} />
    ),
  },
  {
    key: 'status',
    header: 'Status',
    sortable: true,
    cell: (request: any) => <StatusBadge status={request.status} />,
  },
  {
    key: 'reported_date',
    header: 'Reported',
    sortable: true,
    cell: (request: any) => (
      <div className="space-y-1">
        <p className="text-sm">
          {request.reported_date ? format(new Date(request.reported_date), 'MMM d, yyyy') : 'N/A'}
        </p>
        {request.reported_date && (
          <p className="text-xs text-muted-foreground">
            {formatDistanceToNow(new Date(request.reported_date), { addSuffix: true })}
          </p>
        )}
      </div>
    ),
  },
  {
    key: 'completed_date',
    header: 'Completed',
    cell: (request: any) =>
      request.completed_date ? (
        <p className="text-sm">{format(new Date(request.completed_date), 'MMM d, yyyy')}</p>
      ) : (
        <span className="text-sm text-muted-foreground">—</span>
      ),
  },
  {
    key: 'actions',
    header: '',
    cell: (request: any) => (
      <Button variant="ghost" size="sm" asChild>
        <Link href={`/maintenance/${request.id}`}>View</Link>
      </Button>
    ),
  },
]

export default function MaintenancePage() {
  const [maintenanceRequests, setMaintenanceRequests] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  
  useEffect(() => {
    async function loadData() {
      try {
        const data = await getMaintenanceRequests()
        setMaintenanceRequests(data)
      } catch (error) {
        console.error('Failed to load maintenance requests:', error)
      } finally {
        setLoading(false)
      }
    }
    loadData()
  }, [])

  const openCount = maintenanceRequests.filter(
    (r) => r.status === 'open' || r.status === 'in_progress'
  ).length
  const criticalCount = maintenanceRequests.filter((r) => r.priority === 'critical').length
  const completedCount = maintenanceRequests.filter((r) => r.status === 'completed').length
  const avgResolutionTime = '2.5 days'

  return (
    <DashboardShell
      title="Maintenance"
      breadcrumbs={[
        { label: 'Dashboard', href: '/' },
        { label: 'Maintenance' },
      ]}
      action={<AddMaintenanceDialog />}
    >
      <div className="space-y-6">
        {/* Stats */}
        <div className="grid gap-4 md:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Open Requests
              </CardTitle>
              <Wrench className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{openCount}</div>
              <p className="text-xs text-muted-foreground">Awaiting resolution</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Critical
              </CardTitle>
              <AlertTriangle className="h-4 w-4 text-rose-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-rose-600">{criticalCount}</div>
              <p className="text-xs text-muted-foreground">High priority issues</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Completed
              </CardTitle>
              <CheckCircle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{completedCount}</div>
              <p className="text-xs text-muted-foreground">This month</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Avg Resolution
              </CardTitle>
              <Clock className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{avgResolutionTime}</div>
              <p className="text-xs text-muted-foreground">Time to resolve</p>
            </CardContent>
          </Card>
        </div>

        {/* Table */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Maintenance Requests</CardTitle>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              New Request
            </Button>
          </CardHeader>
          <CardContent>
            <DataTable
              data={maintenanceRequests}
              columns={columns}
              searchKey="description"
              searchPlaceholder="Search maintenance requests..."
            />
          </CardContent>
        </Card>
      </div>
    </DashboardShell>
  )
}
