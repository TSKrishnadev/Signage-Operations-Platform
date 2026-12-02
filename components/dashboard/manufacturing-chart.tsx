'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from 'recharts'

interface ManufacturingChartProps {
  products?: any[]
}

export function ManufacturingChart({ products = [] }: ManufacturingChartProps) {
  const statusCounts = products.reduce(
    (acc, product) => {
      acc[product.manufacturing_status] = (acc[product.manufacturing_status] || 0) + 1
      return acc
    },
    {} as Record<string, number>
  )

  const data = [
    { status: 'Pending', count: statusCounts['pending'] || 0 },
    { status: 'In Production', count: statusCounts['in_production'] || 0 },
    { status: 'Quality Check', count: statusCounts['quality_check'] || 0 },
    { status: 'Completed', count: statusCounts['completed'] || 0 },
  ]

  const chartConfig = {
    count: {
      label: 'Products',
      color: 'var(--chart-1)',
    },
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Manufacturing Pipeline</CardTitle>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-[200px] w-full">
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} />
            <XAxis
              dataKey="status"
              tickLine={false}
              axisLine={false}
              tick={{ fontSize: 12 }}
            />
            <YAxis
              tickLine={false}
              axisLine={false}
              tick={{ fontSize: 12 }}
              allowDecimals={false}
            />
            <Bar dataKey="count" fill="var(--chart-1)" radius={[4, 4, 0, 0]} />
            <ChartTooltip content={<ChartTooltipContent />} />
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
