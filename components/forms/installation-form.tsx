'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import type { Installation } from '@/lib/supabase'

interface InstallationFormProps {
  projectId?: string
  customerId?: string
  installation?: Installation
  onSuccess?: () => void
}

export function InstallationForm({
  projectId,
  customerId,
  installation,
  onSuccess,
}: InstallationFormProps) {
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setIsLoading(true)
    setError(null)

    try {
      const formData = new FormData(e.currentTarget)
      
      // Dynamically import server actions to avoid module loading issues
      const { createInstallationAction, updateInstallationAction } = await import('@/app/actions')
      
      let result
      if (installation) {
        result = await updateInstallationAction(installation.id, formData)
      } else {
        if (projectId) formData.append('project_id', projectId)
        if (customerId) formData.append('customer_id', customerId)
        result = await createInstallationAction(formData)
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
    <form onSubmit={handleSubmit} className="space-y-6">
      {error && (
        <div className="rounded-lg bg-destructive/10 p-3 text-sm text-destructive">
          {error}
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="site_address">Site Address *</Label>
          <Input
            id="site_address"
            name="site_address"
            defaultValue={installation?.site_address || ''}
            required
            placeholder="Installation site address"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="product_id">Product *</Label>
          <Select defaultValue={installation?.product_id || ''} name="product_id">
            <SelectTrigger>
              <SelectValue placeholder="Select product" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="product-1">Product 1</SelectItem>
              <SelectItem value="product-2">Product 2</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="status">Status</Label>
          <Select defaultValue={installation?.status || 'scheduled'} name="status">
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="scheduled">Scheduled</SelectItem>
              <SelectItem value="in_progress">In Progress</SelectItem>
              <SelectItem value="completed">Completed</SelectItem>
              <SelectItem value="cancelled">Cancelled</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="scheduled_date">Scheduled Date</Label>
          <Input
            id="scheduled_date"
            name="scheduled_date"
            type="date"
            defaultValue={installation?.scheduled_date || ''}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="actual_completion_date">Actual Completion Date</Label>
          <Input
            id="actual_completion_date"
            name="actual_completion_date"
            type="date"
            defaultValue={installation?.actual_completion_date || ''}
          />
        </div>
      </div>

      <div className="flex justify-end gap-3">
        <Button type="submit" disabled={isLoading}>
          {isLoading ? 'Saving...' : installation ? 'Update Installation' : 'Create Installation'}
        </Button>
      </div>
    </form>
  )
}
