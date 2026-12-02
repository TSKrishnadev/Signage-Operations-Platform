import { DashboardShell } from '@/components/dashboard/dashboard-shell'
import { AddInstallationDialog } from '@/components/dialogs/add-installation-dialog'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { getInstallations } from '@/lib/api'
import { isPast } from 'date-fns'
import {
    Calendar,
    CheckCircle,
    Clock,
    Truck,
} from 'lucide-react'
import { InstallationsTable } from './installations-table'

export default async function InstallationsPage() {
  const installations = await getInstallations()
  
  const scheduledCount = installations.filter((i) => i.status === 'scheduled').length
  const inProgressCount = installations.filter((i) => i.status === 'in_progress').length
  const completedCount = installations.filter((i) => i.status === 'completed').length
  const delayedCount = installations.filter(
    (i) =>
      i.status !== 'completed' &&
      i.status !== 'cancelled' &&
      i.scheduled_date &&
      isPast(new Date(i.scheduled_date))
  ).length

  return (
    <DashboardShell
      title="Installations"
      breadcrumbs={[
        { label: 'Dashboard', href: '/' },
        { label: 'Installations' },
      ]}
      action={<AddInstallationDialog />}
    >
      <div className="space-y-6">
        {/* Stats */}
        <div className="grid gap-4 md:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Scheduled
              </CardTitle>
              <Calendar className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{scheduledCount}</div>
              <p className="text-xs text-muted-foreground">Upcoming installations</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                In Progress
              </CardTitle>
              <Truck className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{inProgressCount}</div>
              <p className="text-xs text-muted-foreground">Currently installing</p>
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
              <p className="text-xs text-muted-foreground">Successfully installed</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Delayed
              </CardTitle>
              <Clock className="h-4 w-4 text-rose-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-rose-600">{delayedCount}</div>
              <p className="text-xs text-muted-foreground">Past scheduled date</p>
            </CardContent>
          </Card>
        </div>

        {/* Table */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>All Installations</CardTitle>
          </CardHeader>
          <CardContent>
            <InstallationsTable data={installations} />
          </CardContent>
        </Card>
      </div>
    </DashboardShell>
  )
}
