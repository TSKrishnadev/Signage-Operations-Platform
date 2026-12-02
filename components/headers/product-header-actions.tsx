'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { ArrowLeft } from 'lucide-react'
import { EditProductDialog } from '@/components/dialogs/edit-product-dialog'
import { DeleteConfirmationDialog } from '@/components/dialogs/delete-confirmation-dialog'
import { deleteProductAction } from '@/app/actions'
import type { Product } from '@/lib/supabase'

interface ProductHeaderActionsProps {
  product: Product
}

export function ProductHeaderActions({ product }: ProductHeaderActionsProps) {
  const router = useRouter()

  const handleDelete = async () => {
    const result = await deleteProductAction(product.id)
    if (!result.success) throw new Error(result.error)
    router.push('/products')
  }

  return (
    <div className="flex items-center justify-between">
      <Button variant="ghost" asChild>
        <Link href="/products">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Products
        </Link>
      </Button>
      <div className="flex gap-2">
        <EditProductDialog product={product} />
        <DeleteConfirmationDialog
          title="Delete Product"
          description={`Are you sure you want to delete "${product.product_name}"? This action cannot be undone.`}
          onConfirm={handleDelete}
        />
      </div>
    </div>
  )
}