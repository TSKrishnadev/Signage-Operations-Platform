import Link from 'next/link'
import { notFound } from 'next/navigation'
import { DashboardShell } from '@/components/dashboard/dashboard-shell'
import { StatusBadge } from '@/components/dashboard/status-badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Separator } from '@/components/ui/separator'
import {
  getInstallationById,
  getCustomerById,
  getMaintenanceByInstallation,
} from '@/lib/api'
import {
  ArrowLeft,
  Edit,
  MapPin,
  Calendar,
  Building2,
  Package,
  AlertCircle,
  Clock,
  Wrench,
} from 'lucide-react'
import { format, formatDistanceToNow } from 'date-fns'
import { InstallationHeaderActions } from '@/components/headers/installation-header-actions'

export default async function InstallationDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const installation = await getInstallationById(id)

  if (!installation) {
    notFound()
  }

  const [customer, maintenanceRequests] = await Promise.all([
    getCustomerById(installation.customer_id),
    getMaintenanceByInstallation(id),
  ])

  return (
    <DashboardShell
      title="Installation Details"
      breadcrumbs={[
        { label: 'Dashboard', href: '/' },
        { label: 'Installations', href: '/installations' },
        { label: `Installation #${installation.id.slice(0, 8)}` },
      ]}
    >
      <div className="space-y-6">
        {/* Header Actions */}
        <InstallationHeaderActions installation={installation} />

        {/* Installation Info */}
        <div className="grid gap-6 lg:grid-cols-3">
          <Card className="lg:col-span-2">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="space-y-1">
                  <CardTitle className="text-2xl">
                    Installation #{installation.id.slice(0, 8)}
                  </CardTitle>
                  <p className="text-muted-foreground flex items-center gap-1.5">
                    <MapPin className="h-4 w-4" />
                    {installation.site_address || 'Location TBD'}
                  </p>
                </div>
                <StatusBadge status={installation.status} />
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Schedule Info */}
              <div className="grid gap-4 md:grid-cols-2">
                <div className="flex items-center gap-3 rounded-lg border p-3">
                  <Calendar className="h-5 w-5 text-muted-foreground" />
                  <div>
                    <p className="text-xs text-muted-foreground">Scheduled Date</p>
                    <p className="font-medium">
                      {installation.scheduled_date
                        ? format(new Date(installation.scheduled_date), 'MMMM d, yyyy')
                        : 'Not scheduled'
                      }
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3 rounded-lg border p-3">
                  <Clock className="h-5 w-5 text-muted-foreground" />
                  <div>
                    <p className="text-xs text-muted-foreground">Completion Date</p>
                    <p className="font-medium">
                      {installation.actual_completion_date
                        ? format(new Date(installation.actual_completion_date), 'MMMM d, yyyy')
                        : 'Not completed'}
                    </p>
                  </div>
                </div>
              </div>

              {/* Related Entities */}
              <div className="space-y-3">
                {customer && (
                  <div className="flex items-center gap-3 rounded-lg border p-3">
                    <Building2 className="h-5 w-5 text-muted-foreground" />
                    <div className="flex-1">
                      <p className="text-xs text-muted-foreground">Customer</p>
                      <Link
                        href={`/customers/${customer.id}`}
                        className="font-medium hover:underline"
                      >
                        {customer.name}
                      </Link>
                    </div>
                    <StatusBadge status={customer.priority} />
                  </div>
                )}
                <div className="flex items-center gap-3 rounded-lg border p-3">
                  <Package className="h-5 w-5 text-muted-foreground" />
                  <div className="flex-1">
                    <p className="text-xs text-muted-foreground">Installation ID</p>
                    <p className="font-medium">#{installation.id.slice(0, 8)}</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Sidebar */}
          <div className="space-y-4">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                  <AlertCircle className="h-4 w-4" />
                  Installation Status
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold capitalize">{installation.status}</div>
                <p className="text-sm text-muted-foreground">
                  {installation.scheduled_date
                    ? `Scheduled: ${format(new Date(installation.scheduled_date), 'MMM d, yyyy')}`
                    : 'No schedule set'
                  }
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                  <Wrench className="h-4 w-4" />
                  Maintenance Requests
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{maintenanceRequests.length}</div>
                <p className="text-sm text-muted-foreground">
                  {maintenanceRequests.filter((m) => m.status === 'open').length} open
                </p>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Maintenance Requests */}
        <Card>
          <CardHeader>
            <CardTitle>Maintenance Requests</CardTitle>
          </CardHeader>
          <CardContent>
            {maintenanceRequests.length === 0 ? (
              <p className="text-center text-muted-foreground py-8">
                No maintenance requests for this installation
              </p>
            ) : (
              <div className="space-y-4">
                {maintenanceRequests.map((request) => (
                  <div key={request.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="space-y-1">
                      <Link
                        href={`/maintenance/${request.id}`}
                        className="font-medium hover:underline"
                      >
                        {request.issue_description || 'Maintenance Request'}
                      </Link>
                      <p className="text-sm text-muted-foreground">
                        Priority: {request.priority} • Status: {request.status}
                      </p>
                    </div>
                    <StatusBadge status={request.status} />
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </DashboardShell>
  )
}
