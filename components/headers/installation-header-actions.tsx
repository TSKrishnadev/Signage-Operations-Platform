'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { ArrowLeft } from 'lucide-react'
import { EditInstallationDialog } from '@/components/dialogs/edit-installation-dialog'
import { UpdateInstallationStatusDialog } from '@/components/dialogs/update-installation-status-dialog'
import { AddInstallationLogDialog } from '@/components/dialogs/add-installation-log-dialog'
import { DeleteConfirmationDialog } from '@/components/dialogs/delete-confirmation-dialog'
import { deleteInstallationAction } from '@/app/actions'

interface InstallationHeaderActionsProps {
  installation: any
}

export function InstallationHeaderActions({ installation }: InstallationHeaderActionsProps) {
  const router = useRouter()

  const handleDelete = async () => {
    const result = await deleteInstallationAction(installation.id)
    if (!result.success) throw new Error(result.error)
    router.push('/installations')
  }

  return (
    <div className="flex items-center justify-between">
      <Button variant="ghost" asChild>
        <Link href="/installations">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Installations
        </Link>
      </Button>
      <div className="flex gap-2">
        <EditInstallationDialog installation={installation} />
        <UpdateInstallationStatusDialog installation={installation} />
        <AddInstallationLogDialog installationId={installation.id} />
        <DeleteConfirmationDialog
          title="Delete Installation"
          description="Are you sure you want to delete this installation? This action cannot be undone."
          onConfirm={handleDelete}
        />
      </div>
    </div>
  )
}