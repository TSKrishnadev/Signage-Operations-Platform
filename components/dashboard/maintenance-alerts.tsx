'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { StatusBadge } from './status-badge'
import { getMaintenanceAlerts, getCustomerById } from '@/lib/api'
import { formatDistanceToNow } from 'date-fns'
import { ArrowRight, AlertTriangle } from 'lucide-react'

export function MaintenanceAlerts() {
  const [alerts, setAlerts] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadData = async () => {
      try {
        const data = await getMaintenanceAlerts()
        setAlerts(data)
      } catch (error) {
        console.error('Failed to load maintenance alerts:', error)
      } finally {
        setLoading(false)
      }
    }

    loadData()
  }, [])

  return (
    <Card className="h-full">
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="text-base flex items-center gap-2">
          <AlertTriangle className="h-4 w-4 text-amber-500" />
          Maintenance Alerts
        </CardTitle>
        <Button variant="ghost" size="sm" asChild>
          <Link href="/maintenance">
            View all <ArrowRight className="ml-1 h-4 w-4" />
          </Link>
        </Button>
      </CardHeader>
      <CardContent className="space-y-4">
        {loading ? (
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="animate-pulse">
                <div className="flex items-start justify-between gap-2">
                  <div className="space-y-2 flex-1">
                    <div className="h-4 bg-muted rounded w-32"></div>
                    <div className="h-3 bg-muted rounded w-20"></div>
                  </div>
                  <div className="h-6 bg-muted rounded w-16"></div>
                </div>
                <div className="flex justify-between mt-2">
                  <div className="h-3 bg-muted rounded w-24"></div>
                  <div className="h-3 bg-muted rounded w-20"></div>
                </div>
              </div>
            ))}
          </div>
        ) : alerts.length === 0 ? (
          <p className="text-sm text-muted-foreground text-center py-8">
            No critical maintenance alerts
          </p>
        ) : (
          alerts.map((request) => (
            <div
              key={request.id}
              className="flex flex-col gap-2 rounded-lg border p-3"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="space-y-1">
                  <p className="font-medium leading-none line-clamp-1">
                    {request.issue_description || 'Maintenance Request'}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Priority: {request.priority}
                  </p>
                </div>
                <StatusBadge status={request.priority} />
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">
                  Created{' '}
                  {formatDistanceToNow(new Date(request.created_at), {
                    addSuffix: true,
                  })}
                </span>
                <StatusBadge status={request.status} />
              </div>
            </div>
          ))
        )}
      </CardContent>
    </Card>
  )
}
