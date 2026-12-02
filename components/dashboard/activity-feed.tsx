import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { ScrollArea } from '@/components/ui/scroll-area'
import {
  Bell,
  CheckCircle,
  AlertCircle,
  Clock,
  Factory,
  Truck,
} from 'lucide-react'
import { formatDistanceToNow } from 'date-fns'

interface ActivityFeedProps {
  activities?: any[]
}

const getNotificationIcon = (entityType: string) => {
  switch (entityType) {
    case 'project':
      return CheckCircle
    case 'maintenance_request':
      return AlertCircle
    case 'quality_check':
      return Factory
    case 'installation':
      return Truck
    default:
      return Bell
  }
}

const getNotificationColor = (entityType: string) => {
  switch (entityType) {
    case 'project':
      return 'text-emerald-600 bg-emerald-50'
    case 'maintenance_request':
      return 'text-rose-600 bg-rose-50'
    case 'quality_check':
      return 'text-amber-600 bg-amber-50'
    case 'manufacturing_batch':
      return 'text-sky-600 bg-sky-50'
    case 'installation':
      return 'text-indigo-600 bg-indigo-50'
    default:
      return 'text-slate-600 bg-slate-50'
  }
}

export function ActivityFeed({ activities = [] }: ActivityFeedProps) {
  const sortedActivities = [...activities].sort(
    (a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
  )

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle className="text-base">Recent Activity</CardTitle>
      </CardHeader>
      <CardContent className="p-0">
        <ScrollArea className="h-[400px] px-6">
          <div className="space-y-4 pb-4">
            {sortedActivities.map((activity) => {
              const Icon = getNotificationIcon(activity.entity_type)
              const colorClass = getNotificationColor(activity.entity_type)
              return (
                <div key={activity.id} className="flex gap-3">
                  <div
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${colorClass}`}
                  >
                    <Icon className="h-4 w-4" />
                  </div>
                  <div className="flex-1 space-y-1">
                    <p className="text-sm leading-snug">{activity.message}</p>
                    <p className="text-xs text-muted-foreground">
                      {formatDistanceToNow(new Date(activity.created_at), { addSuffix: true })}
                    </p>
                  </div>
                </div>
              )
            })}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  )
}
