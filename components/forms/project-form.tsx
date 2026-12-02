'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import type { Project } from '@/lib/supabase'

interface ProjectFormProps {
  customerId?: string
  project?: Project
  onSuccess?: () => void
}

interface CustomerOption {
  id: string
  name: string
}

export function ProjectForm({ customerId, project, onSuccess }: ProjectFormProps) {
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const [customers, setCustomers] = useState<CustomerOption[]>([])

  useEffect(() => {
    if (!customerId) {
      import('@/lib/api').then(({ getCustomers }) => {
        getCustomers().then((data) => setCustomers(data as any))
      })
    }
  }, [customerId])

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setIsLoading(true)
    setError(null)

    try {
      const formData = new FormData(e.currentTarget)
      
      // Dynamically import server actions to avoid module loading issues
      const { createProjectAction, updateProjectAction } = await import('@/app/actions')
      
      let result
      if (project) {
        result = await updateProjectAction(project.id, formData)
      } else {
        if (customerId) formData.append('customer_id', customerId)
        result = await createProjectAction(formData)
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
        {!customerId && (
          <div className="space-y-2">
            <Label htmlFor="customer_id">Customer *</Label>
            <Select name="customer_id" required defaultValue={project?.customer_id || ''}>
              <SelectTrigger>
                <SelectValue placeholder="Select customer" />
              </SelectTrigger>
              <SelectContent>
                {customers.map((c) => (
                  <SelectItem key={c.id} value={c.id}>
                    {c.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        )}

        <div className="space-y-2">
          <Label htmlFor="name">Project Name *</Label>
          <Input
            id="name"
            name="name"
            defaultValue={project?.project_name}
            required
            placeholder="Project name"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="status">Status</Label>
          <Select defaultValue={project?.status || 'planning'} name="status">
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="planning">Planning</SelectItem>
              <SelectItem value="in_progress">In Progress</SelectItem>
              <SelectItem value="on_hold">On Hold</SelectItem>
              <SelectItem value="completed">Completed</SelectItem>
              <SelectItem value="cancelled">Cancelled</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="start_date">Start Date</Label>
          <Input
            id="start_date"
            name="start_date"
            type="date"
            defaultValue={project?.start_date || ''}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="end_date">Expected Completion Date</Label>
          <Input
            id="end_date"
            name="end_date"
            type="date"
            defaultValue={project?.expected_completion_date || ''}
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="description">Description</Label>
        <Textarea
          id="description"
          name="description"
          defaultValue={project?.description || ''}
          placeholder="Project description"
          rows={4}
        />
      </div>

      <div className="flex justify-end gap-3">
        <Button type="submit" disabled={isLoading}>
          {isLoading ? 'Saving...' : project ? 'Update Project' : 'Create Project'}
        </Button>
      </div>
    </form>
  )
}
