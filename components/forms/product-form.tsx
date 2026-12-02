'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import type { Product } from '@/lib/supabase'

interface ProductFormProps {
  product?: Product
  onSuccess?: () => void
}

export function ProductForm({ product, onSuccess }: ProductFormProps) {
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setIsLoading(true)
    setError(null)

    try {
      const formData = new FormData(e.currentTarget)
      console.log('[v0] Form submitted with fields:', Object.fromEntries(formData))
      
      const { createProductAction, updateProductAction } = await import('@/app/actions')
      
      let result
      if (product) {
        console.log('[v0] Updating product:', product.id)
        result = await updateProductAction(product.id, formData)
      } else {
        console.log('[v0] Creating new product')
        result = await createProductAction(formData)
      }

      console.log('[v0] Server action result:', result)

      if (!result.success) {
        setError(result.error || 'An error occurred')
        return
      }

      console.log('[v0] Product saved successfully')
      onSuccess?.()
    } catch (err) {
      console.error('[v0] Form submission error:', err)
      setError((err as Error).message)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && (
        <div className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
          {error}
        </div>
      )}

      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="name">Product Name *</Label>
          <Input
            id="name"
            name="name"
            placeholder="e.g., LED Sign Panel"
            required
            defaultValue={product?.product_name || ''}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="project_id">Project ID *</Label>
          <Input
            id="project_id"
            name="project_id"
            placeholder="Project ID"
            required
            defaultValue={product?.project_id || ''}
          />
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="signage_type">Signage Type</Label>
          <Select defaultValue={product?.signage_type || 'led'}>
            <SelectTrigger id="signage_type" name="signage_type">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="led">LED Signage</SelectItem>
              <SelectItem value="acrylic">Acrylic</SelectItem>
              <SelectItem value="vinyl">Vinyl</SelectItem>
              <SelectItem value="metal">Metal</SelectItem>
              <SelectItem value="digital">Digital</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="quantity">Quantity</Label>
          <Input
            id="quantity"
            name="quantity"
            type="number"
            placeholder="1"
            defaultValue={product?.quantity || ''}
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="dimensions">Dimensions</Label>
        <Input
          id="dimensions"
          name="dimensions"
          placeholder="e.g., 24x36 inches"
          defaultValue={product?.dimensions || ''}
        />
      </div>

      <Button type="submit" disabled={isLoading} className="w-full">
        {isLoading ? 'Saving...' : product ? 'Update Product' : 'Create Product'}
      </Button>
    </form>
  )
}
