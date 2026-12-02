'use client'

import { useRef, useState } from 'react'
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
import { ManufacturingForm } from '@/components/forms/manufacturing-form'

export function AddManufacturingDialog() {
  const [open, setOpen] = useState(false)
  const dialogRef = useRef<HTMLDivElement>(null)

  const handleSuccess = () => {
    console.log('[v0] Dialog: Form submitted successfully')
    setOpen(false)
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button onClick={() => {
          console.log('[v0] Dialog: Trigger clicked')
          setOpen(true)
        }}>
          <Plus className="mr-2 h-4 w-4" />
          New Batch
        </Button>
      </DialogTrigger>
      <DialogContent 
        ref={dialogRef}
        className="max-w-2xl"
      >
        <DialogHeader>
          <DialogTitle>Create Manufacturing Batch</DialogTitle>
          <DialogDescription>
            Create a new manufacturing batch for production
          </DialogDescription>
        </DialogHeader>
        <div className="py-4">
          <ManufacturingForm onSuccess={handleSuccess} />
        </div>
      </DialogContent>
    </Dialog>
  )
}
