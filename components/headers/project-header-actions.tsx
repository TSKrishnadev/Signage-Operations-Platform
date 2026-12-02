'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { ArrowLeft } from 'lucide-react'
import { EditProjectDialog } from '@/components/dialogs/edit-project-dialog'
import { DeleteConfirmationDialog } from '@/components/dialogs/delete-confirmation-dialog'
import { deleteProjectAction } from '@/app/actions'

interface ProjectHeaderActionsProps {
  projectId: string
  projectName: string
}

export function ProjectHeaderActions({ projectId, projectName }: ProjectHeaderActionsProps) {
  const router = useRouter()

  const handleDelete = async () => {
    const result = await deleteProjectAction(projectId)
    if (!result.success) throw new Error(result.error)
    router.push('/projects')
  }

  return (
    <div className="flex items-center justify-between">
      <Button variant="ghost" asChild>
        <Link href="/projects">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Projects
        </Link>
      </Button>
      <div className="flex gap-2">
        <EditProjectDialog project={{ id: projectId, name: projectName }} />
        <DeleteConfirmationDialog
          title="Delete Project"
          description={`Are you sure you want to delete "${projectName}"? This action cannot be undone and will also delete all associated installations.`}
          onConfirm={handleDelete}
        />
      </div>
    </div>
  )
}