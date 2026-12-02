'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { ArrowLeft } from 'lucide-react'
import { EditMaintenanceDialog } from '@/components/dialogs/edit-maintenance-dialog'
import { DeleteConfirmationDialog } from '@/components/dialogs/delete-confirmation-dialog'
import { deleteMaintenanceAction } from '@/app/actions'
import type { MaintenanceRequest } from '@/lib/supabase'

interface MaintenanceHeaderActionsProps {
  maintenance: MaintenanceRequest
}

export function MaintenanceHeaderActions({ maintenance }: MaintenanceHeaderActionsProps) {
  const router = useRouter()

  const handleDelete = async () => {
    const result = await deleteMaintenanceAction(maintenance.id)
    if (!result.success) throw new Error(result.error)
    router.push('/maintenance')
  }

  return (
    <div className="flex items-center justify-between">
      <Button variant="ghost" asChild>
        <Link href="/maintenance">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Maintenance
        </Link>
      </Button>
      <div className="flex gap-2">
        <EditMaintenanceDialog maintenance={maintenance} />
        <DeleteConfirmationDialog
          title="Delete Maintenance Request"
          description={`Are you sure you want to delete this maintenance request? This action cannot be undone.`}
          onConfirm={handleDelete}
        />
      </div>
    </div>
  )
}