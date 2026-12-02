'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import type { MaintenanceRequest } from '@/lib/supabase'

interface MaintenanceFormProps {
  installationId?: string
  customerId?: string
  maintenance?: MaintenanceRequest
  onSuccess?: () => void
}

export function MaintenanceForm({
  installationId,
  customerId,
  maintenance,
  onSuccess,
}: MaintenanceFormProps) {
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setIsLoading(true)
    setError(null)

    try {
      const formData = new FormData(e.currentTarget)
      
      // Dynamically import server actions to avoid module loading issues
      const { createMaintenanceAction, updateMaintenanceAction } = await import('@/app/actions')
      
      let result
      if (maintenance) {
        result = await updateMaintenanceAction(maintenance.id, formData)
      } else {
        if (installationId) formData.append('installation_id', installationId)
        if (customerId) formData.append('customer_id', customerId)
        result = await createMaintenanceAction(formData)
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
          <Label htmlFor="issue_description">Issue Description</Label>
          <Textarea
            id="issue_description"
            name="issue_description"
            defaultValue={maintenance?.issue_description || ''}
            placeholder="Describe the maintenance issue..."
            rows={3}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="priority">Priority *</Label>
          <Select defaultValue={maintenance?.priority || 'medium'} name="priority">
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="critical">Critical</SelectItem>
              <SelectItem value="high">High</SelectItem>
              <SelectItem value="medium">Medium</SelectItem>
              <SelectItem value="low">Low</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="status">Status</Label>
          <Select defaultValue={maintenance?.status || 'pending'} name="status">
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="pending">Pending</SelectItem>
              <SelectItem value="in_progress">In Progress</SelectItem>
              <SelectItem value="completed">Completed</SelectItem>
              <SelectItem value="on_hold">On Hold</SelectItem>
            </SelectContent>
          </Select>
        </div>

      </div>

      <div className="flex justify-end gap-3">
        <Button type="submit" disabled={isLoading}>
          {isLoading ? 'Saving...' : maintenance ? 'Update Request' : 'Create Request'}
        </Button>
      </div>
    </form>
  )
}
