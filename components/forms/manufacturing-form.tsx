'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import type { ManufacturingBatch } from '@/lib/supabase'

interface ManufacturingFormProps {
  batch?: ManufacturingBatch
  onSuccess?: () => void
}

export function ManufacturingForm({ batch, onSuccess }: ManufacturingFormProps) {
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setIsLoading(true)
    setError(null)

    try {
      const formData = new FormData(e.currentTarget)
      
      const { createManufacturingAction, updateManufacturingAction } = await import('@/app/actions')
      
      let result
      if (batch) {
        result = await updateManufacturingAction(batch.id, formData)
      } else {
        result = await createManufacturingAction(formData)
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
          <Label htmlFor="batch_code">Batch Code *</Label>
          <Input
            id="batch_code"
            name="batch_code"
            placeholder="e.g., BATCH-001"
            required
            defaultValue={batch?.batch_code || ''}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="product_id">Product ID *</Label>
          <Input
            id="product_id"
            name="product_id"
            placeholder="Product ID"
            required
            defaultValue={batch?.product_id || ''}
          />
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="started_at">Started Date</Label>
          <Input
            id="started_at"
            name="started_at"
            type="date"
            defaultValue={batch?.started_at || ''}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="completed_at">Completed Date</Label>
          <Input
            id="completed_at"
            name="completed_at"
            type="date"
            defaultValue={batch?.completed_at || ''}
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="status">Status</Label>
        <Select defaultValue={batch?.status || 'queued'} name="status">
          <SelectTrigger id="status" name="status">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="queued">Queued</SelectItem>
            <SelectItem value="in_progress">In Progress</SelectItem>
            <SelectItem value="quality_check">Quality Check</SelectItem>
            <SelectItem value="completed">Completed</SelectItem>
            <SelectItem value="failed">Failed</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="flex justify-end gap-3">
        <Button type="submit" disabled={isLoading}>
          {isLoading ? 'Saving...' : batch ? 'Update Batch' : 'Create Batch'}
        </Button>
      </div>
    </form>
  )
}
