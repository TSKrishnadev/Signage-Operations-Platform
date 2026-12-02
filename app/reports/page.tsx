'use client'

import { DashboardShell } from '@/components/dashboard/dashboard-shell'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from '@/components/ui/chart'
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  Legend,
  ResponsiveContainer,
} from 'recharts'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { StatusBadge } from '@/components/dashboard/status-badge'

// Sample data for charts
const projectStatusData = [
  { status: 'Planning', count: 5 },
  { status: 'In Progress', count: 12 },
  { status: 'On Hold', count: 2 },
  { status: 'Completed', count: 18 },
]

const manufacturingData = [
  { status: 'Pending', count: 3 },
  { status: 'In Production', count: 8 },
  { status: 'Quality Check', count: 4 },
  { status: 'Completed', count: 15 },
]

const installationStatusData = [
  { status: 'Scheduled', count: 7 },
  { status: 'In Progress', count: 5 },
  { status: 'Completed', count: 22 },
  { status: 'Delayed', count: 1 },
]

const maintenancePriorityData = [
  { priority: 'Critical', count: 2, fill: '#ef4444' },
  { priority: 'High', count: 5, fill: '#f59e0b' },
  { priority: 'Medium', count: 8, fill: '#0ea5e9' },
  { priority: 'Low', count: 12, fill: '#64748b' },
]

const monthlyTrendData = [
  { month: 'Jan', projects: 4, installations: 6, maintenance: 8 },
  { month: 'Feb', projects: 5, installations: 8, maintenance: 5 },
  { month: 'Mar', projects: 3, installations: 5, maintenance: 7 },
  { month: 'Apr', projects: 6, installations: 9, maintenance: 4 },
  { month: 'May', projects: 7, installations: 11, maintenance: 6 },
  { month: 'Jun', projects: 5, installations: 8, maintenance: 9 },
]

const chartConfig = {
  count: { label: 'Count', color: 'hsl(var(--chart-1))' },
  value: { label: 'Count', color: 'hsl(var(--chart-1))' },
  projects: { label: 'Projects', color: 'hsl(var(--chart-1))' },
  installations: { label: 'Installations', color: 'hsl(var(--chart-2))' },
  maintenance: { label: 'Maintenance', color: 'hsl(var(--chart-3))' },
}

const topCustomersData = [
  { name: 'ABC Corp', projects: 5, revenue: '$45,000' },
  { name: 'XYZ Industries', projects: 4, revenue: '$38,000' },
  { name: 'Tech Solutions', projects: 3, revenue: '$28,000' },
  { name: 'Global Services', projects: 3, revenue: '$26,000' },
  { name: 'Premium Brand', projects: 2, revenue: '$22,000' },
]

export default function ReportsPage() {
  return (
    <DashboardShell
      title="Reports"
      breadcrumbs={[
        { label: 'Dashboard', href: '/' },
        { label: 'Reports' },
      ]}
    >
      <div className="space-y-6">
        <Tabs defaultValue="overview" className="space-y-4">
          <TabsList>
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="projects">Projects</TabsTrigger>
            <TabsTrigger value="manufacturing">Manufacturing</TabsTrigger>
            <TabsTrigger value="customers">Customers</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            {/* Monthly Trends */}
            <Card>
              <CardHeader>
                <CardTitle>Monthly Trends</CardTitle>
              </CardHeader>
              <CardContent>
                <ChartContainer config={chartConfig} className="h-80 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={monthlyTrendData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" />
                      <YAxis />
                      <ChartTooltip content={<ChartTooltipContent />} />
                      <Legend />
                      <Line
                        type="monotone"
                        dataKey="projects"
                        stroke="var(--color-projects)"
                        strokeWidth={2}
                      />
                      <Line
                        type="monotone"
                        dataKey="installations"
                        stroke="var(--color-installations)"
                        strokeWidth={2}
                      />
                      <Line
                        type="monotone"
                        dataKey="maintenance"
                        stroke="var(--color-maintenance)"
                        strokeWidth={2}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </ChartContainer>
              </CardContent>
            </Card>

            {/* Status Distribution */}
            <div className="grid gap-6 lg:grid-cols-2">
              {/* Project Status */}
              <Card>
                <CardHeader>
                  <CardTitle>Project Status</CardTitle>
                </CardHeader>
                <CardContent>
                  <ChartContainer config={chartConfig} className="h-80 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={projectStatusData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="status" />
                        <YAxis />
                        <ChartTooltip content={<ChartTooltipContent />} />
                        <Bar dataKey="count" fill="var(--color-count)" />
                      </BarChart>
                    </ResponsiveContainer>
                  </ChartContainer>
                </CardContent>
              </Card>

              {/* Installation Status */}
              <Card>
                <CardHeader>
                  <CardTitle>Installation Status</CardTitle>
                </CardHeader>
                <CardContent>
                  <ChartContainer config={chartConfig} className="h-80 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={installationStatusData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="status" />
                        <YAxis />
                        <ChartTooltip content={<ChartTooltipContent />} />
                        <Bar dataKey="count" fill="var(--color-value)" />
                      </BarChart>
                    </ResponsiveContainer>
                  </ChartContainer>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Projects Tab */}
          <TabsContent value="projects" className="space-y-6">
            <div className="grid gap-6 lg:grid-cols-2">
              {/* Project Status Pie */}
              <Card>
                <CardHeader>
                  <CardTitle>Project Status Distribution</CardTitle>
                </CardHeader>
                <CardContent>
                  <ChartContainer config={chartConfig} className="h-80 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={projectStatusData}
                          dataKey="count"
                          nameKey="status"
                          cx="50%"
                          cy="50%"
                          outerRadius={80}
                          label
                        >
                          <Cell fill="hsl(var(--chart-1))" />
                          <Cell fill="hsl(var(--chart-2))" />
                          <Cell fill="hsl(var(--chart-3))" />
                          <Cell fill="hsl(var(--chart-4))" />
                        </Pie>
                        <ChartTooltip content={<ChartTooltipContent />} />
                      </PieChart>
                    </ResponsiveContainer>
                  </ChartContainer>
                </CardContent>
              </Card>

              {/* Manufacturing Status */}
              <Card>
                <CardHeader>
                  <CardTitle>Manufacturing Status</CardTitle>
                </CardHeader>
                <CardContent>
                  <ChartContainer config={chartConfig} className="h-80 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={manufacturingData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="status" />
                        <YAxis />
                        <ChartTooltip content={<ChartTooltipContent />} />
                        <Bar dataKey="count" fill="var(--color-projects)" />
                      </BarChart>
                    </ResponsiveContainer>
                  </ChartContainer>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Manufacturing Tab */}
          <TabsContent value="manufacturing" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Maintenance Priority Distribution</CardTitle>
              </CardHeader>
              <CardContent>
                <ChartContainer config={chartConfig} className="h-80 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={maintenancePriorityData}
                        dataKey="count"
                        nameKey="priority"
                        cx="50%"
                        cy="50%"
                        outerRadius={80}
                        label
                      >
                        {maintenancePriorityData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.fill} />
                        ))}
                      </Pie>
                      <ChartTooltip content={<ChartTooltipContent />} />
                    </PieChart>
                  </ResponsiveContainer>
                </ChartContainer>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Customers Tab */}
          <TabsContent value="customers" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Top Customers</CardTitle>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Customer</TableHead>
                      <TableHead>Projects</TableHead>
                      <TableHead>Revenue</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {topCustomersData.map((customer) => (
                      <TableRow key={customer.name}>
                        <TableCell className="font-medium">{customer.name}</TableCell>
                        <TableCell>{customer.projects}</TableCell>
                        <TableCell>{customer.revenue}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardShell>
  )
}
