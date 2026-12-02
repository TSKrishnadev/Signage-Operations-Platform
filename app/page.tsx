'use client'

import { useAuth } from '@/contexts/auth-context'
import { ActivityFeed } from '@/components/dashboard/activity-feed'
import { DashboardShell } from '@/components/dashboard/dashboard-shell'
import { KpiCard } from '@/components/dashboard/kpi-card'
import { MaintenanceAlerts } from '@/components/dashboard/maintenance-alerts'
import { ManufacturingChart } from '@/components/dashboard/manufacturing-chart'
import { ProjectStatusChart } from '@/components/dashboard/project-status-chart'
import { UpcomingInstallations } from '@/components/dashboard/upcoming-installations'
import {
    getCustomers,
    getInstallations,
    getMaintenanceAlerts,
    getManufacturingBatches,
    getProjects,
} from '@/lib/api'
import {
    Factory,
    FolderKanban,
    Package,
    Truck,
    Users,
    Wrench,
} from 'lucide-react'
import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import Link from 'next/link'

export default function DashboardPage() {
  const { user, loading } = useAuth()
  const router = useRouter()
  const [projects, setProjects] = useState<any[]>([])
  const [customers, setCustomers] = useState<any[]>([])
  const [installations, setInstallations] = useState<any[]>([])
  const [batches, setBatches] = useState<any[]>([])
  const [dataLoading, setDataLoading] = useState(true)

  useEffect(() => {
    if (!loading && !user) {
      router.push('/auth/login')
      return
    }

    if (user) {
      loadData()
    }
  }, [user, loading, router])

  const loadData = async () => {
    try {
      const [projectsData, customersData, installationsData, batchesData] = await Promise.all([
        getProjects(),
        getCustomers(),
        getInstallations(),
        getManufacturingBatches(),
      ])
      setProjects(projectsData)
      setCustomers(customersData)
      setInstallations(installationsData)
      setBatches(batchesData)
    } catch (error) {
      console.error('Failed to load data:', error)
    } finally {
      setDataLoading(false)
    }
  }

  if (loading || dataLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    )
  }

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100">
        <Card className="w-full max-w-md">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl">Welcome to The Signage</CardTitle>
            <CardDescription>
              Enterprise operations platform for signage management
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Button asChild className="w-full">
                <Link href="/auth/login">
                  Sign In
                </Link>
              </Button>
              <Button variant="outline" asChild className="w-full">
                <Link href="/auth/signup">
                  Create Account
                </Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  // Mock maintenance alerts for now
  const maintenanceAlerts = []

  // Calculate KPIs
  const activeProjects = projects.filter(
    (p) => p.status === 'in_progress' || p.status === 'planning'
  ).length
  const totalCustomers = customers.length
  const pendingInstallations = installations.filter(
    (i) => i.status === 'scheduled' || i.status === 'in_progress'
  ).length
  const openMaintenance = maintenanceAlerts.length
  const batchesInProgress = batches.filter((b) => b.status === 'in_progress').length
  const batchesQualityCheck = batches.filter((b) => b.status === 'quality_check').length

  return (
    <DashboardShell title="Dashboard">
      <div className="space-y-6">
        {/* KPI Cards */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
          <KpiCard
            title="Active Projects"
            value={activeProjects}
            description="ongoing and planning"
            icon={FolderKanban}
            color="blue"
            trend={{ value: 12, isPositive: true }}
          />
          <KpiCard
            title="Total Customers"
            value={totalCustomers}
            description="all time"
            icon={Users}
            color="green"
            trend={{ value: 8, isPositive: true }}
          />
          <KpiCard
            title="Pending Installations"
            value={pendingInstallations}
            description="scheduled and in progress"
            icon={Truck}
            color="orange"
            trend={{ value: pendingInstallations > 0 ? 5 : 0, isPositive: pendingInstallations === 0 }}
          />
          <KpiCard
            title="Critical Issues"
            value={openMaintenance}
            description="requires attention"
            icon={Wrench}
            color="red"
            trend={{ value: openMaintenance > 0 ? 1 : 0, isPositive: false }}
          />
          <KpiCard
            title="Batches in Progress"
            value={batchesInProgress}
            description="manufacturing"
            icon={Factory}
            color="purple"
            trend={{ value: 15, isPositive: true }}
          />
          <KpiCard
            title="Quality Checks"
            value={batchesQualityCheck}
            description="pending review"
            icon={Package}
            color="blue"
            trend={{ value: batchesQualityCheck > 0 ? 3 : 0, isPositive: batchesQualityCheck === 0 }}
          />
        </div>

        {/* Charts Row */}
        <div className="grid gap-4 lg:grid-cols-2">
          <ProjectStatusChart projects={projects} />
          <ManufacturingChart products={[]} />
        </div>

        {/* Main Content Grid */}
        <div className="grid gap-4 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-4">
            <UpcomingInstallations />
            <MaintenanceAlerts />
          </div>
          <div>
            <ActivityFeed activities={[]} />
          </div>
        </div>
      </div>
    </DashboardShell>
  )
}
