'use client'

import { ProductForm } from '@/components/forms/product-form'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import type { Product } from '@/lib/supabase'
import { Edit } from 'lucide-react'
import { useState } from 'react'

interface EditProductDialogProps {
  product: Product
}

export function EditProductDialog({ product }: EditProductDialogProps) {
  const [open, setOpen] = useState(false)

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>
          <Edit className="mr-2 h-4 w-4" />
          Edit Product
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-150">
        <DialogHeader>
          <DialogTitle>Edit Product</DialogTitle>
          <DialogDescription>
            Update product details and specifications.
          </DialogDescription>
        </DialogHeader>
        <ProductForm
          product={product}
          onSuccess={() => setOpen(false)}
        />
      </DialogContent>
    </Dialog>
  )
}