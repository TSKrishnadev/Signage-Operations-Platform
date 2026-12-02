'use client'

import Link from 'next/link'
import { DataTable } from '@/components/dashboard/data-table'
import { StatusBadge } from '@/components/dashboard/status-badge'
import { Button } from '@/components/ui/button'
import { ClickableId } from '@/components/ui/clickable-id'
import { Calendar, FolderKanban, Clock, CheckCircle } from 'lucide-react'
import { Progress } from '@/components/ui/progress'
import { format, differenceInDays, isPast } from 'date-fns'
import type { Project } from '@/lib/supabase'

function getProjectProgress(
  status: string,
  startDate: string | null,
  endDate: string | null
): number {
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

const columns = [
  {
    key: 'id',
    header: 'Project ID',
    sortable: true,
    cell: (project: Project) => (
      <ClickableId id={project.id} />
    ),
  },
  {
    key: 'name',
    header: 'Project',
    sortable: true,
    cell: (project: Project) => (
      <div className="space-y-1">
        <Link
          href={`/projects/${project.id}`}
          className="font-medium hover:underline"
        >
          {project.project_name}
        </Link>
        <p className="text-sm text-muted-foreground">
          {project.description || 'No description'}
        </p>
      </div>
    ),
  },
  {
    key: 'status',
    header: 'Status',
    sortable: true,
    cell: (project: Project) => <StatusBadge status={project.status} />,
  },
  {
    key: 'progress',
    header: 'Progress',
    cell: (project: Project) => {
      const progress = getProjectProgress(
        project.status,
        project.start_date ?? null,
        project.expected_completion_date ?? null
      )
      return (
        <div className="w-32 space-y-1">
          <Progress value={progress} className="h-2" />
          <span className="text-xs text-muted-foreground">{progress}%</span>
        </div>
      )
    },
  },
  {
    key: 'start_date',
    header: 'Timeline',
    sortable: true,
    cell: (project: Project) => {
      const isOverdue =
        project.status !== 'completed' &&
        project.status !== 'cancelled' &&
        project.expected_completion_date &&
        isPast(new Date(project.expected_completion_date))
      return (
        <div className="space-y-1">
          <div className="flex items-center gap-1 text-sm">
            <Calendar className="h-3.5 w-3.5 text-muted-foreground" />
            {project.start_date
              ? format(new Date(project.start_date), 'MMM d')
              : 'TBD'}{' '}
            -{' '}
            {project.expected_completion_date
              ? format(new Date(project.expected_completion_date), 'MMM d, yyyy')
              : 'TBD'}
          </div>
          {isOverdue && (
            <span className="text-xs text-rose-600 font-medium">Overdue</span>
          )}
        </div>
      )
    },
  },
] as const

interface ProjectsTableProps {
  projects: Project[]
}

export function ProjectsTable({ projects }: ProjectsTableProps) {
  return (
    <DataTable
      data={projects}
      columns={columns as any}
      searchKey="project_name"
      searchPlaceholder="Search projects..."
    />
  )
}

