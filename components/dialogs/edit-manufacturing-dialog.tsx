'use client'

import { ManufacturingForm } from '@/components/forms/manufacturing-form'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import type { ManufacturingBatch } from '@/lib/supabase'
import { Edit } from 'lucide-react'
import { useState } from 'react'

interface EditManufacturingDialogProps {
  batch: ManufacturingBatch
}

export function EditManufacturingDialog({ batch }: EditManufacturingDialogProps) {
  const [open, setOpen] = useState(false)

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>
          <Edit className="mr-2 h-4 w-4" />
          Edit Batch
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-150">
        <DialogHeader>
          <DialogTitle>Edit Manufacturing Batch</DialogTitle>
          <DialogDescription>
            Update batch details and status.
          </DialogDescription>
        </DialogHeader>
        <ManufacturingForm
          batch={batch}
          onSuccess={() => setOpen(false)}
        />
      </DialogContent>
    </Dialog>
  )
}