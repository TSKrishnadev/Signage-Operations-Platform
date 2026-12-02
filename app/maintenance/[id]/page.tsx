import Link from 'next/link'
import { notFound } from 'next/navigation'
import { DashboardShell } from '@/components/dashboard/dashboard-shell'
import { StatusBadge } from '@/components/dashboard/status-badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import {
  AlertTriangle,
  Calendar,
  ArrowLeft,
  Edit,
  Wrench,
  MapPin,
} from 'lucide-react'
import { format } from 'date-fns'
import { getMaintenanceById } from '@/lib/api'
import { MaintenanceHeaderActions } from '@/components/headers/maintenance-header-actions'

export default async function MaintenanceDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const maintenance = await getMaintenanceById(id)

  if (!maintenance) {
    notFound()
  }

  return (
    <DashboardShell
      title={`Maintenance Request - ${maintenance.id.slice(0, 8)}`}
      breadcrumbs={[
        { label: 'Dashboard', href: '/' },
        { label: 'Maintenance', href: '/maintenance' },
        { label: maintenance.id.slice(0, 8) },
      ]}
      action={<MaintenanceHeaderActions maintenance={maintenance} />}
    >
      <div className="space-y-6">
        {/* Status Overview */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-2">
                <Wrench className="h-5 w-5" />
                Maintenance Request Details
              </CardTitle>
              <StatusBadge status={maintenance.status} />
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <label className="text-sm font-medium text-muted-foreground">
                  Installation ID
                </label>
                <p className="text-sm">{maintenance.installation_id}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-muted-foreground">
                  Priority
                </label>
                <div className="flex items-center gap-2">
                  <Badge
                    variant={
                      maintenance.priority === 'critical'
                        ? 'destructive'
                        : maintenance.priority === 'high'
                        ? 'default'
                        : 'secondary'
                    }
                  >
                    {maintenance.priority}
                  </Badge>
                  {maintenance.priority === 'critical' && (
                    <AlertTriangle className="h-4 w-4 text-destructive" />
                  )}
                </div>
              </div>
              <div>
                <label className="text-sm font-medium text-muted-foreground">
                  Reported Date
                </label>
                <p className="text-sm flex items-center gap-2">
                  <Calendar className="h-4 w-4" />
                  {format(new Date(maintenance.created_at), 'PPP')}
                </p>
              </div>
              <div>
                <label className="text-sm font-medium text-muted-foreground">
                  Resolved Date
                </label>
                <p className="text-sm">
                  {maintenance.updated_at && maintenance.status === 'resolved'
                    ? format(new Date(maintenance.updated_at), 'PPP')
                    : 'Not resolved yet'}
                </p>
              </div>
            </div>

            <div>
              <label className="text-sm font-medium text-muted-foreground">
                Description
              </label>
              <p className="text-sm mt-1">{maintenance.issue_description}</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardShell>
  )
}