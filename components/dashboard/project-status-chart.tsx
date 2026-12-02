'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart'
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts'

interface ProjectStatusChartProps {
  projects?: any[]
}

export function ProjectStatusChart({ projects = [] }: ProjectStatusChartProps) {
  const statusCounts = projects.reduce(
    (acc, project) => {
      acc[project.status] = (acc[project.status] || 0) + 1
      return acc
    },
    {} as Record<string, number>
  )

  const data = [
    { name: 'Planning', value: statusCounts['planning'] || 0, color: '#0ea5e9' },
    { name: 'In Progress', value: statusCounts['in_progress'] || 0, color: '#f59e0b' },
    { name: 'On Hold', value: statusCounts['on_hold'] || 0, color: '#64748b' },
    { name: 'Completed', value: statusCounts['completed'] || 0, color: '#10b981' },
    { name: 'Cancelled', value: statusCounts['cancelled'] || 0, color: '#ef4444' },
  ].filter((item) => item.value > 0)

  const chartConfig = {
    planning: { label: 'Planning', color: '#0ea5e9' },
    in_progress: { label: 'In Progress', color: '#f59e0b' },
    on_hold: { label: 'On Hold', color: '#64748b' },
    completed: { label: 'Completed', color: '#10b981' },
    cancelled: { label: 'Cancelled', color: '#ef4444' },
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Projects by Status</CardTitle>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-[200px] w-full">
          <PieChart>
            <ChartTooltip content={<ChartTooltipContent />} />
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={50}
              outerRadius={80}
              paddingAngle={2}
              dataKey="value"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
          </PieChart>
        </ChartContainer>
        <div className="mt-4 flex flex-wrap justify-center gap-4">
          {data.map((item) => (
            <div key={item.name} className="flex items-center gap-2">
              <div
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: item.color }}
              />
              <span className="text-sm text-muted-foreground">
                {item.name} ({item.value})
              </span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
