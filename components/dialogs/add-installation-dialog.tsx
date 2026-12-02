'use client'

import { useState } from 'react'
import { Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { InstallationForm } from '@/components/forms/installation-form'

interface AddInstallationDialogProps {
  projectId?: string
  customerId?: string
}

export function AddInstallationDialog({
  projectId,
  customerId,
}: AddInstallationDialogProps) {
  const [open, setOpen] = useState(false)

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          New Installation
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Create Installation</DialogTitle>
          <DialogDescription>
            Schedule and track a new installation
          </DialogDescription>
        </DialogHeader>
        <InstallationForm
          projectId={projectId}
          customerId={customerId}
          onSuccess={() => setOpen(false)}
        />
      </DialogContent>
    </Dialog>
  )
}
