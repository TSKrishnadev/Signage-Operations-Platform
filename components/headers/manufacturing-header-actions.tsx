'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { ArrowLeft } from 'lucide-react'
import { EditManufacturingDialog } from '@/components/dialogs/edit-manufacturing-dialog'
import { DeleteConfirmationDialog } from '@/components/dialogs/delete-confirmation-dialog'
import { deleteManufacturingAction } from '@/app/actions'
import type { ManufacturingBatch } from '@/lib/supabase'

interface ManufacturingHeaderActionsProps {
  batch: ManufacturingBatch
}

export function ManufacturingHeaderActions({ batch }: ManufacturingHeaderActionsProps) {
  const router = useRouter()

  const handleDelete = async () => {
    const result = await deleteManufacturingAction(batch.id)
    if (!result.success) throw new Error(result.error)
    router.push('/manufacturing')
  }

  return (
    <div className="flex items-center justify-between">
      <Button variant="ghost" asChild>
        <Link href="/manufacturing">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Manufacturing
        </Link>
      </Button>
      <div className="flex gap-2">
        <EditManufacturingDialog batch={batch} />
        <DeleteConfirmationDialog
          title="Delete Manufacturing Batch"
          description={`Are you sure you want to delete batch "${batch.batch_code}"? This action cannot be undone.`}
          onConfirm={handleDelete}
        />
      </div>
    </div>
  )
}