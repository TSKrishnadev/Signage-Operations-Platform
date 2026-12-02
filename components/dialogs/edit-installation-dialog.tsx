'use client'

import { InstallationForm } from '@/components/forms/installation-form'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Edit } from 'lucide-react'
import { useState } from 'react'

interface EditInstallationDialogProps {
  installation: any
}

export function EditInstallationDialog({ installation }: EditInstallationDialogProps) {
  const [open, setOpen] = useState(false)

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>
          <Edit className="mr-2 h-4 w-4" />
          Edit Installation
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-150">
        <DialogHeader>
          <DialogTitle>Edit Installation</DialogTitle>
          <DialogDescription>
            Update installation details, location, and schedule.
          </DialogDescription>
        </DialogHeader>
        <InstallationForm
          installation={installation}
          onSuccess={() => setOpen(false)}
        />
      </DialogContent>
    </Dialog>
  )
}