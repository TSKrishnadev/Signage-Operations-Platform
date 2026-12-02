'use client'

import React from 'react'
import type { Project } from '@/lib/supabase'

interface ClickableIdProps {
  id: string
  className?: string
}

export function ClickableId({ id, className }: ClickableIdProps) {
  const handleCopy = () => {
    navigator.clipboard.writeText(id)
  }

  return (
    <div 
      className={`font-mono text-xs bg-muted px-2 py-1 rounded cursor-pointer hover:bg-muted/80 transition-colors ${className || ''}`}
      onClick={handleCopy}
      title="Click to copy full ID"
    >
      {id}
    </div>
  )
}
