'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { DashboardShell } from '@/components/dashboard/dashboard-shell'
import { DataTable } from '@/components/dashboard/data-table'
import { StatusBadge } from '@/components/dashboard/status-badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { ClickableId } from '@/components/ui/clickable-id'
import { getProducts, getManufacturingBatches } from '@/lib/api'
import { AddProductDialog } from '@/components/dialogs/add-product-dialog'
import { Package, Factory, CheckCircle, Clock, Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'

const signageTypeColors: Record<string, string> = {
  led: 'bg-amber-100 text-amber-700 border-amber-200',
  acrylic: 'bg-sky-100 text-sky-700 border-sky-200',
  hoarding: 'bg-slate-100 text-slate-700 border-slate-200',
  vinyl: 'bg-emerald-100 text-emerald-700 border-emerald-200',
  neon: 'bg-rose-100 text-rose-700 border-rose-200',
  digital: 'bg-indigo-100 text-indigo-700 border-indigo-200',
  metal: 'bg-zinc-100 text-zinc-700 border-zinc-200',
}

const columns = [
  {
    key: 'name',
    header: 'Product',
    sortable: true,
    cell: (product: any) => (
      <div className="space-y-1">
        <Link
          href={`/products/${product.id}`}
          className="font-medium hover:underline"
        >
          {product.name}
        </Link>
        <p className="text-sm text-muted-foreground">
          SKU: {product.sku}
        </p>
      </div>
    ),
  },
  {
    key: 'id',
    header: 'Product ID',
    sortable: true,
    cell: (product: any) => (
      <ClickableId id={product.id} />
    ),
  },
  {
    key: 'project_id',
    header: 'Project ID',
    sortable: true,
    cell: (product: any) => (
      <ClickableId id={product.project_id} />
    ),
  },
  {
    key: 'category',
    header: 'Category',
    sortable: true,
    cell: (product: any) => (
      <span
        className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium capitalize ${signageTypeColors[product.category?.toLowerCase()] || 'bg-slate-100 text-slate-700'}`}
      >
        {product.category || 'Uncategorized'}
      </span>
    ),
  },
  {
    key: 'quantity',
    header: 'Quantity',
    cell: (product: any) => (
      <span className="font-medium">{product.quantity || 0}</span>
    ),
  },
  {
    key: 'dimensions',
    header: 'Dimensions',
    cell: (product: any) => (
      <span className="text-sm text-muted-foreground">
        {product.dimensions || 'N/A'}
      </span>
    ),
  },
  {
    key: 'actions',
    header: '',
    cell: (product: any) => (
      <Button variant="ghost" size="sm" asChild>
        <Link href={`/products/${product.id}`}>View</Link>
      </Button>
    ),
  },
]

export default function ProductsPage() {
  const [products, setProducts] = useState<any[]>([])
  const [batches, setBatches] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function loadData() {
      try {
        const [productsData, batchesData] = await Promise.all([
          getProducts(),
          getManufacturingBatches(),
        ])
        setProducts(productsData)
        setBatches(batchesData)
      } catch (error) {
        console.error('Failed to load data:', error)
      } finally {
        setLoading(false)
      }
    }
    loadData()
  }, [])

  if (loading) {
    return (
      <DashboardShell title="Products">
        <div className="flex items-center justify-center h-96">
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </DashboardShell>
    )
  }

  const inProgressCount = batches.filter((b) => b.status === 'in_progress').length
  const qualityCheckCount = batches.filter((b) => b.status === 'quality_check').length
  const completedCount = batches.filter((b) => b.status === 'completed').length
  
  const byType = products.reduce(
    (acc, p) => {
      const category = p.category || 'Uncategorized'
      acc[category] = (acc[category] || 0) + 1
      return acc
    },
    {} as Record<string, number>
  )

  return (
    <DashboardShell
      title="Products"
      breadcrumbs={[
        { label: 'Dashboard', href: '/' },
        { label: 'Products' },
      ]}
      action={<AddProductDialog />}
    >
      <div className="space-y-6">
        {/* Stats */}
        <div className="grid gap-4 md:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Total Products
              </CardTitle>
              <Package className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{products.length}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                In Production
              </CardTitle>
              <Factory className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{inProgressCount}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Quality Check
              </CardTitle>
              <Clock className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{qualityCheckCount}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Completed
              </CardTitle>
              <CheckCircle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{completedCount}</div>
            </CardContent>
          </Card>
        </div>

        {/* Product Types Overview */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Products by Category</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              {Object.entries(byType).map(([type, count]) => (
                <Badge
                  key={type}
                  variant="secondary"
                  className={`${signageTypeColors[type.toLowerCase()] || ''} text-sm`}
                >
                  <span className="capitalize">{type as string}</span>
                  <span className="ml-1 font-bold">{count as number}</span>
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Table */}
        <Card>
          <CardHeader>
            <CardTitle>All Products</CardTitle>
          </CardHeader>
          <CardContent>
            <DataTable
              data={products}
              columns={columns}
              searchKey="name"
              searchPlaceholder="Search products..."
            />
          </CardContent>
        </Card>
      </div>
    </DashboardShell>
  )
}
