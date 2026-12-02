'use client'

import { MaintenanceForm } from '@/components/forms/maintenance-form'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import type { MaintenanceRequest } from '@/lib/supabase'
import { Edit } from 'lucide-react'
import { useState } from 'react'

interface EditMaintenanceDialogProps {
  maintenance: MaintenanceRequest
}

export function EditMaintenanceDialog({ maintenance }: EditMaintenanceDialogProps) {
  const [open, setOpen] = useState(false)

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>
          <Edit className="mr-2 h-4 w-4" />
          Edit Request
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-150">
        <DialogHeader>
          <DialogTitle>Edit Maintenance Request</DialogTitle>
          <DialogDescription>
            Update maintenance request details and status.
          </DialogDescription>
        </DialogHeader>
        <MaintenanceForm
          maintenance={maintenance}
          onSuccess={() => setOpen(false)}
        />
      </DialogContent>
    </Dialog>
  )
}