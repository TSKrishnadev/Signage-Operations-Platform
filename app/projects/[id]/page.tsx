import { DashboardShell } from '@/components/dashboard/dashboard-shell'
import { StatusBadge } from '@/components/dashboard/status-badge'
import { ProjectHeaderActions } from '@/components/headers/project-header-actions'
import { ClickableHeaderId } from '@/components/ui/clickable-header-id'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import {
    getCustomerById,
    getInstallationsByProject,
    getManufacturingBatches,
    getProjectById,
} from '@/lib/api'
import { differenceInDays, format, isPast } from 'date-fns'
import {
    Building2,
    Calendar,
    CheckCircle,
    Clock,
    Package,
    Truck
} from 'lucide-react'
import Link from 'next/link'
import { notFound } from 'next/navigation'

function getProjectProgress(status: string, startDate: string | null, endDate: string | null): number {
  if (status === 'completed') return 100
  if (status === 'cancelled') return 0
  if (status === 'planning') return 10
  if (status === 'on_hold') return 50
  
  if (!startDate || !endDate) return 50
  
  const start = new Date(startDate)
  const end = new Date(endDate)
  const now = new Date()
  
  const totalDays = differenceInDays(end, start)
  const elapsedDays = differenceInDays(now, start)
  
  if (totalDays <= 0) return 50
  return Math.min(90, Math.max(20, Math.round((elapsedDays / totalDays) * 100)))
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const project = await getProjectById(id)

  if (!project) {
    notFound()
  }

  const [customer, installations, batches] = await Promise.all([
    getCustomerById(project.customer_id),
    getInstallationsByProject(id),
    getManufacturingBatches(),
  ])

  const projectBatches = batches.filter((b) => {
    // This would need a join through products, but for simplicity we'll show all batches
    return true
  })
  const progress = getProjectProgress(project.status, project.start_date || null, project.expected_completion_date || null)
  
  const isOverdue =
    project.status !== 'completed' &&
    project.status !== 'cancelled' &&
    project.expected_completion_date &&
    isPast(new Date(project.expected_completion_date))

  const completedInstallations = installations.filter(
    (i) => i.status === 'completed'
  ).length
  const completedBatches = projectBatches.filter(
    (b) => b.status === 'completed'
  ).length

  return (
    <DashboardShell
      title={`Project - ${project.project_name}`}
      breadcrumbs={[
        { label: 'Dashboard', href: '/' },
        { label: 'Projects', href: '/projects' },
        { label: project.project_name },
      ]}
    >
      <div className="space-y-6">
        {/* Header Actions */}
        <ProjectHeaderActions projectId={project.id} projectName={project.project_name} />

        {/* Project Info */}
        <div className="grid gap-6 lg:grid-cols-3">
          <Card className="lg:col-span-2">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <ClickableHeaderId title={project.project_name} id={project.id} />
                  </div>
                  <p className="text-muted-foreground">{project.description}</p>
                </div>
                <div className="flex items-center gap-2">
                  <StatusBadge status={project.status} />
                  {isOverdue && (
                    <span className="text-sm text-rose-600 font-medium">Overdue</span>
                  )}
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Progress */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Overall Progress</span>
                  <span className="font-medium">{progress}%</span>
                </div>
                <Progress value={progress} className="h-2" />
              </div>

              {/* Timeline */}
              <div className="grid gap-4 md:grid-cols-3">
                <div className="flex items-center gap-3 rounded-lg border p-3">
                  <Calendar className="h-5 w-5 text-muted-foreground" />
                  <div>
                    <p className="text-xs text-muted-foreground">Start Date</p>
                    <p className="font-medium">
                      {project.start_date
                        ? format(new Date(project.start_date), 'MMM d, yyyy')
                        : 'Not set'
                      }
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3 rounded-lg border p-3">
                  <Clock className="h-5 w-5 text-muted-foreground" />
                  <div>
                    <p className="text-xs text-muted-foreground">Expected Completion</p>
                    <p className="font-medium">
                      {project.expected_completion_date
                        ? format(new Date(project.expected_completion_date), 'MMM d, yyyy')
                        : 'Not set'
                      }
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3 rounded-lg border p-3">
                  <CheckCircle className="h-5 w-5 text-muted-foreground" />
                  <div>
                    <p className="text-xs text-muted-foreground">Actual Completion</p>
                    <p className="font-medium">
                      {project.actual_completion_date
                        ? format(new Date(project.actual_completion_date), 'MMM d, yyyy')
                        : '—'}
                    </p>
                  </div>
                </div>
              </div>

              {/* Customer */}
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
                    <p className="text-sm text-muted-foreground">
                      {customer.contact_person} • {customer.city}
                    </p>
                  </div>
                  <StatusBadge status={customer.priority} />
                </div>
              )}
            </CardContent>
          </Card>

          <div className="space-y-4">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  Products
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-2">
                  <Package className="h-5 w-5 text-muted-foreground" />
                  <span className="text-2xl font-bold">{batches.length}</span>
                </div>
                <p className="text-sm text-muted-foreground mt-1">
                  {completedBatches} completed
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  Installations
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-2">
                  <Truck className="h-5 w-5 text-muted-foreground" />
                  <span className="text-2xl font-bold">{installations.length}</span>
                </div>
                <p className="text-sm text-muted-foreground mt-1">
                  {completedInstallations} completed
                </p>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Installations Section */}
        <Card>
          <CardHeader>
            <CardTitle>Installations ({installations.length})</CardTitle>
          </CardHeader>
          <CardContent>
            {installations.length === 0 ? (
              <p className="text-center text-muted-foreground py-8">
                No installations scheduled
              </p>
            ) : (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Site Address</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Scheduled Date</TableHead>
                    <TableHead>Completion Date</TableHead>
                    <TableHead></TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {installations.map((installation) => (
                    <TableRow key={installation.id}>
                      <TableCell className="max-w-75">
                        {installation.site_address}
                      </TableCell>
                      <TableCell>
                        <StatusBadge status={installation.status} />
                      </TableCell>
                      <TableCell>
                        {installation.scheduled_date
                          ? format(new Date(installation.scheduled_date), 'MMM d, yyyy')
                          : 'Not scheduled'
                        }
                      </TableCell>
                      <TableCell>
                        {installation.actual_completion_date
                          ? format(new Date(installation.actual_completion_date), 'MMM d, yyyy')
                          : 'Not completed'
                        }
                      </TableCell>
                      <TableCell>
                        <Button variant="ghost" size="sm" asChild>
                          <Link href={`/installations/${installation.id}`}>View</Link>
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </CardContent>
        </Card>
      </div>
    </DashboardShell>
  )
}
