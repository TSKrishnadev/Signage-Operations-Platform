import Link from 'next/link'
import { notFound } from 'next/navigation'
import { DashboardShell } from '@/components/dashboard/dashboard-shell'
import { StatusBadge } from '@/components/dashboard/status-badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import {
  Package,
  Calendar,
  ArrowLeft,
  Edit,
  DollarSign,
  Hash,
} from 'lucide-react'
import { format } from 'date-fns'
import { getProductById } from '@/lib/api'
import { ProductHeaderActions } from '@/components/headers/product-header-actions'

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const product = await getProductById(id)

  if (!product) {
    notFound()
  }

  return (
    <DashboardShell
      title={`Product - ${product.product_name}`}
      breadcrumbs={[
        { label: 'Dashboard', href: '/' },
        { label: 'Products', href: '/products' },
        { label: product.product_name },
      ]}
      action={<ProductHeaderActions product={product} />}
    >
      <div className="space-y-6">
        {/* Product Overview */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-2">
                <Package className="h-5 w-5" />
                Product Details
              </CardTitle>
              <Badge variant="outline">{product.signage_type}</Badge>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <label className="text-sm font-medium text-muted-foreground">
                  Product Name
                </label>
                <p className="text-sm font-medium">{product.product_name}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-muted-foreground">
                  Product ID
                </label>
                <p className="text-sm font-mono">{product.id}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-muted-foreground">
                  Project ID
                </label>
                <p className="text-sm font-mono">{product.project_id}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-muted-foreground">
                  Signage Type
                </label>
                <p className="text-sm">{product.signage_type || 'Not specified'}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-muted-foreground">
                  Quantity
                </label>
                <p className="text-sm flex items-center gap-2">
                  <Hash className="h-4 w-4" />
                  {product.quantity}
                </p>
              </div>
              <div>
                <label className="text-sm font-medium text-muted-foreground">
                  Dimensions
                </label>
                <p className="text-sm">{product.dimensions || 'Not specified'}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-muted-foreground">
                  Manufacturing Status
                </label>
                <p className="text-sm">{product.manufacturing_status}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardShell>
  )
}