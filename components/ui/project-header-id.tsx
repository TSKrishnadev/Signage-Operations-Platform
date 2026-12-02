'use client'

import React from 'react'
import { CardTitle } from '@/components/ui/card'
import { ClickableId } from '@/components/ui/clickable-id'

interface ProjectHeaderIdProps {
  projectId: string
}

export function ProjectHeaderId({ projectId }: ProjectHeaderIdProps) {
  return (
    <div className="flex items-center gap-2">
      <CardTitle className="text-2xl">Project Name</CardTitle>
      <ClickableId id={projectId} />
    </div>
  )
}
