'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import type { Inventory } from '@/lib/supabase'

interface InventoryFormProps {
  inventory?: Inventory
  onSuccess?: () => void
}

export function InventoryForm({ inventory, onSuccess }: InventoryFormProps) {
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setIsLoading(true)
    setError(null)

    try {
      const formData = new FormData(e.currentTarget)
      
      const { createInventoryAction, updateInventoryAction } = await import('@/app/actions')
      
      let result
      if (inventory) {
        result = await updateInventoryAction(inventory.id, formData)
      } else {
        result = await createInventoryAction(formData)
      }

      if (!result.success) {
        setError(result.error || 'An error occurred')
        return
      }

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
          <Label htmlFor="product_id">Product ID *</Label>
          <Input
            id="product_id"
            name="product_id"
            placeholder="Product ID"
            required
            defaultValue={inventory?.product_id || ''}
          />
        </div>

      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="available_quantity">Available Quantity</Label>
          <Input
            id="available_quantity"
            name="available_quantity"
            type="number"
            placeholder="0"
            defaultValue={inventory?.available_quantity || ''}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="allocated_quantity">Allocated Quantity</Label>
          <Input
            id="allocated_quantity"
            name="allocated_quantity"
            type="number"
            placeholder="0"
            defaultValue={inventory?.allocated_quantity || ''}
          />
        </div>
      </div>

      <div className="flex justify-end gap-3">
        <Button type="submit" disabled={isLoading}>
          {isLoading ? 'Saving...' : inventory ? 'Update Inventory' : 'Create Inventory'}
        </Button>
      </div>
    </form>
  )
}
