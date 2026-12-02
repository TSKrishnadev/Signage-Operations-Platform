'use client'

import { useEffect, useState } from 'react'
import { DashboardShell } from '@/components/dashboard/dashboard-shell'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import {
  Bell,
  AlertCircle,
  CheckCircle,
  Clock,
  Wrench,
  Truck,
  Factory,
  Trash2,
  Check,
} from 'lucide-react'
import { format, formatDistanceToNow } from 'date-fns'

interface Notification {
  id: string
  type: 'maintenance' | 'installation' | 'manufacturing' | 'project' | 'alert'
  title: string
  message: string
  severity: 'critical' | 'warning' | 'info'
  read: boolean
  created_at: string
  related_id?: string
}

const mockNotifications: Notification[] = [
  {
    id: '1',
    type: 'maintenance',
    title: 'Critical: Installation #12 Requires Maintenance',
    message: 'Installation at Site A is reporting critical issues. Immediate attention required.',
    severity: 'critical',
    read: false,
    created_at: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: '2',
    type: 'installation',
    title: 'Installation Scheduled: Project Beta',
    message: 'Installation scheduled for March 15, 2026. Team assigned and materials prepared.',
    severity: 'info',
    read: false,
    created_at: new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: '3',
    type: 'manufacturing',
    title: 'Manufacturing Batch Completed',
    message: 'Batch #MFG-2048 has completed quality checks and is ready for shipment.',
    severity: 'info',
    read: true,
    created_at: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: '4',
    type: 'maintenance',
    title: 'Warning: Equipment Maintenance Due',
    message: 'Equipment maintenance is due within 7 days. Schedule now to avoid downtime.',
    severity: 'warning',
    read: true,
    created_at: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: '5',
    type: 'project',
    title: 'Project #PRJ-005 Status Update',
    message: 'Project "Downtown Signage" has progressed to 75% completion.',
    severity: 'info',
    read: true,
    created_at: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: '6',
    type: 'alert',
    title: 'Budget Alert: Project Spending',
    message: 'Project "Tech Campus" is approaching 90% of allocated budget.',
    severity: 'warning',
    read: true,
    created_at: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
  },
]

const getIcon = (type: Notification['type']) => {
  switch (type) {
    case 'maintenance':
      return <Wrench className="h-4 w-4" />
    case 'installation':
      return <Truck className="h-4 w-4" />
    case 'manufacturing':
      return <Factory className="h-4 w-4" />
    case 'alert':
      return <AlertCircle className="h-4 w-4" />
    default:
      return <Bell className="h-4 w-4" />
  }
}

const getSeverityColor = (severity: Notification['severity']) => {
  switch (severity) {
    case 'critical':
      return 'destructive'
    case 'warning':
      return 'secondary'
    case 'info':
    default:
      return 'default'
  }
}

const getSeverityIcon = (severity: Notification['severity']) => {
  switch (severity) {
    case 'critical':
      return <AlertCircle className="h-4 w-4 text-destructive" />
    case 'warning':
      return <Clock className="h-4 w-4 text-yellow-600" />
    case 'info':
    default:
      return <CheckCircle className="h-4 w-4 text-green-600" />
  }
}

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState<Notification[]>(mockNotifications)
  const [filter, setFilter] = useState<'all' | 'unread' | 'critical'>('all')

  const filteredNotifications = notifications.filter((n) => {
    if (filter === 'unread') return !n.read
    if (filter === 'critical') return n.severity === 'critical'
    return true
  })

  const unreadCount = notifications.filter((n) => !n.read).length

  const handleMarkAsRead = (id: string) => {
    setNotifications(notifications.map((n) => (n.id === id ? { ...n, read: true } : n)))
  }

  const handleMarkAllAsRead = () => {
    setNotifications(notifications.map((n) => ({ ...n, read: true })))
  }

  const handleDelete = (id: string) => {
    setNotifications(notifications.filter((n) => n.id !== id))
  }

  const handleClearAll = () => {
    setNotifications([])
  }

  return (
    <DashboardShell
      title="Notifications"
      action={
        <div className="flex gap-2">
          {unreadCount > 0 && (
            <Button variant="outline" size="sm" onClick={handleMarkAllAsRead}>
              Mark all as read
            </Button>
          )}
          {notifications.length > 0 && (
            <Button variant="outline" size="sm" onClick={handleClearAll}>
              Clear all
            </Button>
          )}
        </div>
      }
    >
      <div className="space-y-4">
        {/* Filter Tabs */}
        <div className="flex gap-2">
          <Button
            variant={filter === 'all' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setFilter('all')}
          >
            All ({notifications.length})
          </Button>
          <Button
            variant={filter === 'unread' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setFilter('unread')}
          >
            Unread ({unreadCount})
          </Button>
          <Button
            variant={filter === 'critical' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setFilter('critical')}
          >
            Critical ({notifications.filter((n) => n.severity === 'critical').length})
          </Button>
        </div>

        {/* Notifications List */}
        {filteredNotifications.length === 0 ? (
          <Card className="border-dashed">
            <CardContent className="flex flex-col items-center justify-center py-12">
              <Bell className="h-12 w-12 text-muted-foreground opacity-50 mb-4" />
              <p className="text-lg font-medium text-muted-foreground">
                {filter === 'all' ? 'No notifications' : `No ${filter} notifications`}
              </p>
              <p className="text-sm text-muted-foreground">
                {filter === 'all'
                  ? 'You are all caught up!'
                  : 'You have no items in this category.'}
              </p>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-2">
            {filteredNotifications.map((notification) => (
              <Card
                key={notification.id}
                className={`transition-colors ${
                  notification.read ? '' : 'bg-muted/50 border-primary/50'
                }`}
              >
                <CardContent className="p-4">
                  <div className="flex gap-4">
                    <div className="pt-1">{getIcon(notification.type)}</div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex-1">
                          <p className="font-medium text-sm">{notification.title}</p>
                          <p className="text-sm text-muted-foreground mt-1">
                            {notification.message}
                          </p>
                          <p className="text-xs text-muted-foreground mt-2">
                            {formatDistanceToNow(new Date(notification.created_at), {
                              addSuffix: true,
                            })}
                          </p>
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge
                            variant={getSeverityColor(notification.severity)}
                            className="flex gap-1"
                          >
                            {getSeverityIcon(notification.severity)}
                            <span className="capitalize text-xs">
                              {notification.severity}
                            </span>
                          </Badge>
                        </div>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      {!notification.read && (
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleMarkAsRead(notification.id)}
                          title="Mark as read"
                        >
                          <Check className="h-4 w-4" />
                        </Button>
                      )}
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleDelete(notification.id)}
                        title="Delete notification"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </DashboardShell>
  )
}
