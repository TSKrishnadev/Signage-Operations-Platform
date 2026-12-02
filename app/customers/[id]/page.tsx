import { DashboardShell } from '@/components/dashboard/dashboard-shell'
import { StatusBadge } from '@/components/dashboard/status-badge'
import { CustomerHeaderActions } from '@/components/headers/customer-header-actions'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import {
    getCustomerById,
    getInstallationsByCustomer,
    getProjectsByCustomer,
    getProductById,
} from '@/lib/api'
import { format } from 'date-fns'
import {
    Calendar,
    FolderKanban,
    Mail,
    MapPin,
    Phone,
    Truck
} from 'lucide-react'
import Link from 'next/link'
import { notFound } from 'next/navigation'

export default async function CustomerDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const customer = await getCustomerById(id)

  if (!customer) {
    notFound()
  }

  const [projects, installations] = await Promise.all([
    getProjectsByCustomer(id),
    getInstallationsByCustomer(id),
  ])

  return (
    <DashboardShell
      title={customer.name}
      breadcrumbs={[
        { label: 'Dashboard', href: '/' },
        { label: 'Customers', href: '/customers' },
        { label: customer.name },
      ]}
    >
      <div className="space-y-6">
        {/* Header Actions */}
        <CustomerHeaderActions customerId={customer.id} customerName={customer.name} />

        {/* Customer Info */}
        <div className="grid gap-6 lg:grid-cols-3">
          <Card className="lg:col-span-2">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-4">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-muted text-xl font-bold">
                    {customer.name.charAt(0)}
                  </div>
                  <div>
                    <CardTitle className="text-2xl">{customer.name}</CardTitle>
                    <p className="text-muted-foreground">{customer.contact_person}</p>
                  </div>
                </div>
                <StatusBadge status={customer.priority} />
              </div>
            </CardHeader>
            <CardContent className="grid gap-4 md:grid-cols-2">
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-sm">
                  <Mail className="h-4 w-4 text-muted-foreground" />
                  <a href={`mailto:${customer.email}`} className="hover:underline">
                    {customer.email}
                  </a>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Phone className="h-4 w-4 text-muted-foreground" />
                  {customer.phone}
                </div>
              </div>
              <div className="space-y-3">
                <div className="flex items-start gap-2 text-sm">
                  <MapPin className="h-4 w-4 text-muted-foreground mt-0.5" />
                  <div>
                    <p>{customer.address}</p>
                    <p className="text-muted-foreground">{customer.city}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Calendar className="h-4 w-4" />
                  Customer since {format(new Date(customer.created_at), 'MMMM yyyy')}
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="space-y-4">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  Projects
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-2">
                  <FolderKanban className="h-5 w-5 text-muted-foreground" />
                  <span className="text-2xl font-bold">{projects.length}</span>
                </div>
                <p className="text-sm text-muted-foreground mt-1">
                  {projects.filter((p) => p.status === 'in_progress').length} active
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  Installations
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-2">
                  <Truck className="h-5 w-5 text-muted-foreground" />
                  <span className="text-2xl font-bold">{installations.length}</span>
                </div>
                <p className="text-sm text-muted-foreground mt-1">
                  {installations.filter((i) => i.status === 'completed').length} completed
                </p>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Tabs for Projects and Installations */}
        <Tabs defaultValue="projects">
          <TabsList>
            <TabsTrigger value="projects">
              Projects ({projects.length})
            </TabsTrigger>
            <TabsTrigger value="installations">
              Installations ({installations.length})
            </TabsTrigger>
          </TabsList>

          <TabsContent value="projects" className="mt-4">
            <Card>
              <CardContent className="pt-6">
                {projects.length === 0 ? (
                  <p className="text-center text-muted-foreground py-8">
                    No projects found for this customer
                  </p>
                ) : (
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Project Name</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Start Date</TableHead>
                        <TableHead>Expected Completion</TableHead>
                        <TableHead></TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {projects.map((project) => (
                        <TableRow key={project.id}>
                          <TableCell>
                            <Link
                              href={`/projects/${project.id}`}
                              className="font-medium hover:underline"
                            >
                              {project.project_name}
                            </Link>
                            <p className="text-sm text-muted-foreground line-clamp-1">
                              {project.description}
                            </p>
                          </TableCell>
                          <TableCell>
                            <StatusBadge status={project.status} />
                          </TableCell>
                          <TableCell>
                            {project.start_date ? format(new Date(project.start_date), 'MMM d, yyyy') : 'Not set'}
                          </TableCell>
                          <TableCell>
                            {project.expected_completion_date 
                              ? format(new Date(project.expected_completion_date), 'MMM d, yyyy')
                              : 'Not set'
                            }
                          </TableCell>
                          <TableCell>
                            <Button variant="ghost" size="sm" asChild>
                              <Link href={`/projects/${project.id}`}>View</Link>
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="installations" className="mt-4">
            <Card>
              <CardContent className="pt-6">
                {installations.length === 0 ? (
                  <p className="text-center text-muted-foreground py-8">
                    No installations found for this customer
                  </p>
                ) : (
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Product</TableHead>
                        <TableHead>Site Address</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Scheduled Date</TableHead>
                        <TableHead></TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {installations.map((installation) => (
                        <TableRow key={installation.id}>
                          <TableCell className="font-medium">
                            Installation #{installation.id.slice(0, 8)}
                          </TableCell>
                            <TableCell className="max-w-50 truncate">
                              {installation.site_address}
                            </TableCell>
                            <TableCell>
                              <StatusBadge status={installation.status} />
                            </TableCell>
                            <TableCell>
                              {installation.scheduled_date 
                                ? format(new Date(installation.scheduled_date), 'MMM d, yyyy')
                                : 'Not set'
                              }
                            </TableCell>
                            <TableCell>
                              <Button variant="ghost" size="sm" asChild>
                                <Link href={`/installations/${installation.id}`}>
                                  View
                                </Link>
                              </Button>
                            </TableCell>
                          </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardShell>
  )
}
