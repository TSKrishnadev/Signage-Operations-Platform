'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { StatusBadge } from './status-badge'
import { getUpcomingInstallations, getCustomerById } from '@/lib/api'
import { format } from 'date-fns'
import { ArrowRight, MapPin, Calendar } from 'lucide-react'

export function UpcomingInstallations() {
  const [installations, setInstallations] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadData = async () => {
      try {
        const data = await getUpcomingInstallations()
        setInstallations(data)
      } catch (error) {
        console.error('Failed to load installations:', error)
      } finally {
        setLoading(false)
      }
    }

    loadData()
  }, [])

  return (
    <Card className="h-full">
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="text-base">Upcoming Installations</CardTitle>
        <Button variant="ghost" size="sm" asChild>
          <Link href="/installations">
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
                    <div className="h-4 bg-muted rounded w-24"></div>
                    <div className="h-3 bg-muted rounded w-32"></div>
                  </div>
                  <div className="h-6 bg-muted rounded w-16"></div>
                </div>
                <div className="flex gap-4 mt-2">
                  <div className="h-3 bg-muted rounded w-20"></div>
                  <div className="h-3 bg-muted rounded w-24"></div>
                </div>
              </div>
            ))}
          </div>
        ) : installations.length === 0 ? (
          <p className="text-sm text-muted-foreground text-center py-8">
            No upcoming installations scheduled
          </p>
        ) : (
          installations.map((installation) => (
            <div
              key={installation.id}
              className="flex flex-col gap-2 rounded-lg border p-3"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="space-y-1">
                  <p className="font-medium leading-none">Installation #{installation.id.slice(0, 8)}</p>
                  <p className="text-sm text-muted-foreground">{installation.site_address}</p>
                </div>
                <StatusBadge status={installation.status} />
              </div>
              <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-1">
                  <Calendar className="h-3.5 w-3.5" />
                  <span>{installation.scheduled_date ? format(new Date(installation.scheduled_date), 'MMM d, yyyy') : 'TBD'}</span>
                </div>
                <div className="flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5" />
                  <span className="truncate max-w-[200px]">{installation.site_address || 'Location TBD'}</span>
                </div>
              </div>
            </div>
          ))
        )}
      </CardContent>
    </Card>
  )
}
