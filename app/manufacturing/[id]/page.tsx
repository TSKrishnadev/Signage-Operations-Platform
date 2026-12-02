import Link from 'next/link'
import { notFound } from 'next/navigation'
import { DashboardShell } from '@/components/dashboard/dashboard-shell'
import { StatusBadge } from '@/components/dashboard/status-badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import {
  Cog,
  Calendar,
  ArrowLeft,
  Edit,
  Package,
  CheckCircle,
} from 'lucide-react'
import { format } from 'date-fns'
import { getManufacturingBatchById } from '@/lib/api'
import { ManufacturingHeaderActions } from '@/components/headers/manufacturing-header-actions'

export default async function ManufacturingDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const batch = await getManufacturingBatchById(id)

  if (!batch) {
    notFound()
  }

  return (
    <DashboardShell
      title={`Manufacturing Batch - ${batch.batch_code}`}
      breadcrumbs={[
        { label: 'Dashboard', href: '/' },
        { label: 'Manufacturing', href: '/manufacturing' },
        { label: batch.batch_code },
      ]}
      action={<ManufacturingHeaderActions batch={batch} />}
    >
      <div className="space-y-6">
        {/* Status Overview */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-2">
                <Cog className="h-5 w-5" />
                Manufacturing Batch Details
              </CardTitle>
              <StatusBadge status={batch.status} />
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <label className="text-sm font-medium text-muted-foreground">
                  Batch Number
                </label>
                <p className="text-sm font-mono">{batch.batch_code}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-muted-foreground">
                  Product ID
                </label>
                <p className="text-sm">{batch.product_id}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-muted-foreground">
                  Status
                </label>
                <p className="text-sm">{batch.status}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-muted-foreground">
                  Started Date
                </label>
                <p className="text-sm flex items-center gap-2">
                  <Calendar className="h-4 w-4" />
                  {batch.started_at ? format(new Date(batch.started_at), 'PPP') : 'Not started'}
                </p>
              </div>
              <div>
                <label className="text-sm font-medium text-muted-foreground">
                  Completion Date
                </label>
                <p className="text-sm">
                  {batch.completed_at
                    ? format(new Date(batch.completed_at), 'PPP')
                    : 'Not completed'}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardShell>
  )
}