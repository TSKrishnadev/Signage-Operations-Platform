import { DashboardShell } from '@/components/dashboard/dashboard-shell'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { getProjects, getCustomerById } from '@/lib/api'
import { AddProjectDialog } from '@/components/dialogs/add-project-dialog'
import { Calendar, FolderKanban, Clock, CheckCircle, Plus } from 'lucide-react'
import { isPast } from 'date-fns'
import { ProjectsTable } from '@/components/dashboard/projects-table'

export default async function ProjectsPage() {
  const projects = await getProjects()
  const activeProjects = projects.filter(
    (p) => p.status === 'in_progress' || p.status === 'planning'
  ).length
  const completedProjects = projects.filter((p) => p.status === 'completed').length
  const overdueProjects = projects.filter(
    (p) =>
      p.status !== 'completed' &&
      p.status !== 'cancelled' &&
      p.expected_completion_date &&
      isPast(new Date(p.expected_completion_date))
  ).length

  return (
    <DashboardShell
      title="Projects"
      breadcrumbs={[
        { label: 'Dashboard', href: '/' },
        { label: 'Projects' },
      ]}
      action={<AddProjectDialog />}
    >
      <div className="space-y-6">
        {/* Stats */}
        <div className="grid gap-4 md:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Total Projects
              </CardTitle>
              <FolderKanban className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{projects.length}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Active
              </CardTitle>
              <Clock className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{activeProjects}</div>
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
              <div className="text-2xl font-bold">{completedProjects}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Overdue
              </CardTitle>
              <Calendar className="h-4 w-4 text-rose-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-rose-600">{overdueProjects}</div>
            </CardContent>
          </Card>
        </div>

        {/* Table */}
        <Card>
          <CardHeader>
            <CardTitle>All Projects</CardTitle>
          </CardHeader>
          <CardContent>
            <ProjectsTable projects={projects as any} />
          </CardContent>
        </Card>
      </div>
    </DashboardShell>
  )
}
