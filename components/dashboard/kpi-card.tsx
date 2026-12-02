import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { cn } from '@/lib/utils'
import type { LucideIcon } from 'lucide-react'

interface KpiCardProps {
  title: string
  value: string | number
  description?: string
  icon: LucideIcon
  trend?: {
    value: number
    isPositive: boolean
  }
  className?: string
  color?: 'blue' | 'green' | 'purple' | 'orange' | 'red'
  animated?: boolean
}

const colorClasses = {
  blue: 'border-blue-200 bg-gradient-to-br from-blue-50 to-white',
  green: 'border-green-200 bg-gradient-to-br from-green-50 to-white',
  purple: 'border-purple-200 bg-gradient-to-br from-purple-50 to-white',
  orange: 'border-orange-200 bg-gradient-to-br from-orange-50 to-white',
  red: 'border-red-200 bg-gradient-to-br from-red-50 to-white',
}

const iconColorClasses = {
  blue: 'text-blue-600',
  green: 'text-green-600',
  purple: 'text-purple-600',
  orange: 'text-orange-600',
  red: 'text-red-600',
}

export function KpiCard({
  title,
  value,
  description,
  icon: Icon,
  trend,
  className,
  color = 'blue',
  animated = false,
}: KpiCardProps) {
  const CardComponent = animated ? require('@/components/ui/card').AnimatedCard : Card
  
  return (
    <CardComponent
      className={cn(
        'relative overflow-hidden border-2 shadow-sm hover:shadow-md transition-all duration-300',
        colorClasses[color],
        className
      )}
    >
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-20 h-20 opacity-10">
        <Icon className="w-full h-full" />
      </div>
      
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
        <CardTitle className="text-sm font-semibold text-muted-foreground">{title}</CardTitle>
        <div className={cn('p-2 rounded-lg bg-white/50 backdrop-blur-sm', iconColorClasses[color])}>
          <Icon className="h-5 w-5" />
        </div>
      </CardHeader>
      
      <CardContent className="pb-4">
        <div className="text-3xl font-bold bg-gradient-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent">
          {value}
        </div>
        
        {(description || trend) && (
          <div className="flex items-center gap-2 mt-2">
            {trend && (
              <div
                className={cn(
                  'flex items-center gap-1 px-2 py-1 rounded-full text-xs font-semibold',
                  trend.isPositive 
                    ? 'bg-emerald-100 text-emerald-700 border border-emerald-200' 
                    : 'bg-rose-100 text-rose-700 border border-rose-200'
                )}
              >
                <span className="text-lg">
                  {trend.isPositive ? '↑' : '↓'}
                </span>
                {Math.abs(trend.value)}%
              </div>
            )}
            {description && (
              <p className="text-xs text-muted-foreground">{description}</p>
            )}
          </div>
        )}
      </CardContent>
    </CardComponent>
  )
}
