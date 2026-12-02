'use client'

import React from 'react'
import { CardTitle } from '@/components/ui/card'
import { ClickableId } from '@/components/ui/clickable-id'

interface ClickableHeaderIdProps {
  title: string
  id: string
  idLabel?: string
}

export function ClickableHeaderId({ title, id, idLabel = "ID" }: ClickableHeaderIdProps) {
  return (
    <div className="flex items-center gap-2">
      <CardTitle className="text-2xl">{title}</CardTitle>
      <ClickableId id={id} />
    </div>
  )
}
