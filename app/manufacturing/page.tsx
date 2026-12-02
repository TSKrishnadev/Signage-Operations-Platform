'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { DashboardShell } from '@/components/dashboard/dashboard-shell'
import { DataTable } from '@/components/dashboard/data-table'
import { StatusBadge } from '@/components/dashboard/status-badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { getManufacturingBatches } from '@/lib/api'
import { AddManufacturingDialog } from '@/components/dialogs/add-manufacturing-dialog'
import { Factory, Clock, CheckCircle, AlertTriangle, Plus } from 'lucide-react'
import { format, formatDistanceToNow } from 'date-fns'

const columns = [
  {
    key: 'batch_number',
    header: 'Batch Number',
    sortable: true,
    cell: (batch: any) => (
      <span className="font-mono font-medium">{batch.batch_number}</span>
    ),
  },
  {
    key: 'product_id',
    header: 'Product',
    cell: (batch: any) => (
      <div className="space-y-1">
        <p className="font-medium">{batch.product_id ? 'Product ID: ' + batch.product_id.slice(0, 8) : 'Unknown'}</p>
        <p className="text-sm text-muted-foreground">Qty: {batch.quantity}</p>
      </div>
    ),
  },
  {
    key: 'status',
    header: 'Status',
    sortable: true,
    cell: (batch: any) => <StatusBadge status={batch.status} />,
  },
  {
    key: 'start_date',
    header: 'Started',
    sortable: true,
    cell: (batch: any) => (
      <div className="space-y-1">
        <p className="text-sm">{batch.start_date ? format(new Date(batch.start_date), 'MMM d, yyyy') : 'TBD'}</p>
        {batch.start_date && (
          <p className="text-xs text-muted-foreground">
            {formatDistanceToNow(new Date(batch.start_date), { addSuffix: true })}
          </p>
        )}
      </div>
    ),
  },
  {
    key: 'completion_date',
    header: 'Completed',
    cell: (batch: any) =>
      batch.completion_date ? (
        <p className="text-sm">{format(new Date(batch.completion_date), 'MMM d, yyyy')}</p>
      ) : (
        <span className="text-sm text-muted-foreground">—</span>
      ),
  },
  {
    key: 'quality_score',
    header: 'QC Score',
    cell: (batch: any) => {
      if (batch.quality_score === null || batch.quality_score === undefined) {
        return <span className="text-sm text-muted-foreground">Pending</span>
      }
      return <StatusBadge status={batch.quality_score >= 80 ? 'pass' : 'fail'} />
    },
  },
  {
    key: 'actions',
    header: '',
    cell: (batch: any) => (
      <Button variant="ghost" size="sm" asChild>
        <Link href={`/manufacturing/${batch.id}`}>View</Link>
      </Button>
    ),
  },
]

export default function ManufacturingPage() {
  const [batches, setBatches] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  
  useEffect(() => {
    async function loadData() {
      try {
        const data = await getManufacturingBatches()
        setBatches(data)
      } catch (error) {
        console.error('Failed to load manufacturing batches:', error)
      } finally {
        setLoading(false)
      }
    }
    loadData()
  }, [])
  
  const inProgressCount = batches.filter((b) => b.status === 'in_progress').length
  const pendingCount = batches.filter((b) => b.status === 'pending').length
  const completedCount = batches.filter((b) => b.status === 'completed').length
  const pendingQCCount = batches.filter((b) => b.status === 'quality_check').length

  return (
    <DashboardShell
      title="Manufacturing"
      breadcrumbs={[
        { label: 'Dashboard', href: '/' },
        { label: 'Manufacturing' },
      ]}
      action={<AddManufacturingDialog />}
    >
      <div className="space-y-6">
        {/* Stats */}
        <div className="grid gap-4 md:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Active Batches
              </CardTitle>
              <Factory className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{inProgressCount}</div>
              <p className="text-xs text-muted-foreground">Currently in production</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Pending
              </CardTitle>
              <Clock className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{pendingCount}</div>
              <p className="text-xs text-muted-foreground">Waiting to start</p>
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
                Pending QC
              </CardTitle>
              <AlertTriangle className="h-4 w-4 text-amber-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{pendingQCCount}</div>
              <p className="text-xs text-muted-foreground">Awaiting inspection</p>
            </CardContent>
          </Card>
        </div>

        {/* Quality Checks Section */}
        {pendingQCCount > 0 && (
          <Card className="border-amber-200 bg-amber-50/50">
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2">
                <AlertTriangle className="h-4 w-4 text-amber-500" />
                Pending Quality Checks
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {batches
                  .filter((b) => b.status === 'quality_check')
                  .map((batch) => (
                    <div
                      key={batch.id}
                      className="flex items-center justify-between rounded-lg border bg-background p-3"
                    >
                      <div className="space-y-1">
                        <p className="font-medium">{batch.batch_number}</p>
                        <p className="text-sm text-muted-foreground">
                          Quality Score: {batch.quality_score || 'Pending'}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm">
                          Qty: {batch.quantity}
                        </p>
                      </div>
                    </div>
                  ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Batches Table */}
        <Card>
          <CardHeader>
            <CardTitle>Manufacturing Batches</CardTitle>
          </CardHeader>
          <CardContent>
            <DataTable
              data={batches}
              columns={columns}
              searchKey="batch_number"
              searchPlaceholder="Search batches..."
            />
          </CardContent>
        </Card>
      </div>
    </DashboardShell>
  )
}
