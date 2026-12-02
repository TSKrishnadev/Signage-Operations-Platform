import { DashboardShell } from '@/components/dashboard/dashboard-shell'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { getCustomers, getProjectsByCustomer } from '@/lib/api'
import { AddCustomerDialog } from '@/components/dialogs/add-customer-dialog'
import { Building2 } from 'lucide-react'
import { CustomersTable } from '@/components/dashboard/customers-table'

export default async function CustomersPage() {
  const customers = await getCustomers()
  const highPriorityCount = customers.filter((c) => c.priority === 'high').length
  const totalCustomers = customers.length

  return (
      <DashboardShell
        title="Customers"
        breadcrumbs={[
          { label: 'Dashboard', href: '/' },
          { label: 'Customers' },
        ]}
        action={<AddCustomerDialog />}
      >
      <div className="space-y-6">
        {/* Stats */}
        <div className="grid gap-4 md:grid-cols-3">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Total Customers
              </CardTitle>
              <Building2 className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{customers.length}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Active Customers
              </CardTitle>
              <Building2 className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{highPriorityCount}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Total Projects
              </CardTitle>
              <Building2 className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{totalCustomers}</div>
            </CardContent>
          </Card>
        </div>

        {/* Table */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>All Customers</CardTitle>
          </CardHeader>
          <CardContent>
            <CustomersTable customers={customers} />
          </CardContent>
        </Card>
      </div>
    </DashboardShell>
  )
}
