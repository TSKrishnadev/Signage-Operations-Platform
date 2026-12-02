'use client'

import { useEffect, useState } from 'react'
import { DashboardShell } from '@/components/dashboard/dashboard-shell'
import { DataTable } from '@/components/dashboard/data-table'
import { StatusBadge } from '@/components/dashboard/status-badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { getInventory, getWarehouses, getProducts } from '@/lib/api'
import { AddInventoryDialog } from '@/components/dialogs/add-inventory-dialog'
import Link from 'next/link'
import {
  Warehouse as WarehouseIcon,
  Package,
  ArrowUpRight,
  ArrowDownLeft,
  RefreshCw,
  MapPin,
  AlertCircle,
  Plus,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { format } from 'date-fns'

const inventoryColumns = [
  {
    key: 'product_id',
    header: 'Product',
    cell: (item: any) => (
      <div className="space-y-1">
        <p className="font-medium">Product ID: {item.product_id?.slice(0, 8) || 'Unknown'}</p>
        <p className="text-sm text-muted-foreground">Qty: {item.quantity}</p>
      </div>
    ),
  },
  {
    key: 'quantity',
    header: 'Quantity',
    sortable: true,
    cell: (item: any) => (
      <span className="font-medium text-emerald-600">{item.quantity || 0}</span>
    ),
  },
  {
    key: 'reorder_status',
    header: 'Status',
    sortable: true,
    cell: (item: any) => (
      <StatusBadge status={item.reorder_status || 'in_stock'} />
    ),
  },
  {
    key: 'last_restocked',
    header: 'Last Restocked',
    sortable: true,
    cell: (item: any) => (
      <span className="text-sm text-muted-foreground">
        {item.last_restocked ? format(new Date(item.last_restocked), 'MMM d, yyyy') : 'Never'}
      </span>
    ),
  },
  {
    key: 'actions',
    header: '',
    cell: () => (
      <Button variant="ghost" size="sm">
        Adjust
      </Button>
    ),
  },
]

const warehouseColumns = [
  {
    key: 'name',
    header: 'Warehouse',
    sortable: true,
    cell: (warehouse: any) => (
      <div className="flex items-center gap-2">
        <MapPin className="h-4 w-4 text-muted-foreground" />
        <div className="space-y-1">
          <p className="font-medium">{warehouse.name}</p>
          <p className="text-sm text-muted-foreground">{warehouse.city || 'Location TBD'}</p>
        </div>
      </div>
    ),
  },
  {
    key: 'current_stock',
    header: 'Current Stock',
    sortable: true,
    cell: (warehouse: any) => (
      <span className="font-medium">{warehouse.current_stock || 0}</span>
    ),
  },
  {
    key: 'capacity',
    header: 'Capacity',
    cell: (warehouse: any) => {
      const capacity = warehouse.capacity || 1000
      const usage = warehouse.current_stock || 0
      const percentage = Math.round((usage / capacity) * 100)
      return (
        <div className="w-40 space-y-1">
          <div className="flex justify-between text-xs">
            <span>{usage} / {capacity}</span>
            <span className={percentage > 80 ? 'text-rose-600' : 'text-muted-foreground'}>
              {percentage}%
            </span>
          </div>
          <Progress value={percentage} className="h-2" />
        </div>
      )
    },
  },
  {
    key: 'actions',
    header: '',
    cell: (warehouse: any) => (
      <Button variant="ghost" size="sm" asChild>
        <Link href={`/inventory/${warehouse.id}`}>View</Link>
      </Button>
    ),
  },
]

export default function InventoryPage() {
  const [inventoryData, setInventoryData] = useState<any[]>([])
  const [warehousesData, setWarehousesData] = useState<any[]>([])
  const [productsData, setProductsData] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  
  useEffect(() => {
    async function loadData() {
      try {
        const [inventory, warehouses, products] = await Promise.all([
          getInventory(),
          getWarehouses(),
          getProducts(),
        ])
        setInventoryData(inventory)
        setWarehousesData(warehouses)
        setProductsData(products)
      } catch (error) {
        console.error('Failed to load inventory data:', error)
      } finally {
        setLoading(false)
      }
    }
    loadData()
  }, [])

  const totalItems = inventoryData.length
  const totalQuantity = inventoryData.reduce((sum, i) => sum + (i.quantity || 0), 0)
  const lowStockItems = inventoryData.filter((i) => i.reorder_status === 'low_stock' || i.reorder_status === 'critical')
  const totalCapacity = warehousesData.reduce((sum, w) => sum + (w.capacity || 0), 0)
  const totalUsed = warehousesData.reduce((sum, w) => sum + (w.current_stock || 0), 0)
  const utilizationRate = totalCapacity > 0 ? Math.round((totalUsed / totalCapacity) * 100) : 0

  return (
    <DashboardShell
      title="Inventory"
      breadcrumbs={[
        { label: 'Dashboard', href: '/' },
        { label: 'Inventory' },
      ]}
      action={<AddInventoryDialog />}
    >
      <div className="space-y-6">
        {/* Stats */}
        <div className="grid gap-4 md:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Total Items
              </CardTitle>
              <Package className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{totalItems}</div>
              <p className="text-xs text-muted-foreground">Tracked products</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Total Quantity
              </CardTitle>
              <Package className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{totalQuantity}</div>
              <p className="text-xs text-muted-foreground">Units in stock</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Low Stock
              </CardTitle>
              <AlertCircle className="h-4 w-4 text-amber-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-amber-600">{lowStockItems.length}</div>
              <p className="text-xs text-muted-foreground">Requiring attention</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Warehouse Usage
              </CardTitle>
              <WarehouseIcon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{utilizationRate}%</div>
              <p className="text-xs text-muted-foreground">Capacity used</p>
            </CardContent>
          </Card>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="inventory" className="space-y-4">
          <TabsList>
            <TabsTrigger value="inventory">Inventory</TabsTrigger>
            <TabsTrigger value="warehouses">Warehouses</TabsTrigger>
            {lowStockItems.length > 0 && (
              <TabsTrigger value="alerts" className="text-amber-600">
                Alerts ({lowStockItems.length})
              </TabsTrigger>
            )}
          </TabsList>

          {/* Inventory Tab */}
          <TabsContent value="inventory">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>Inventory Items</CardTitle>
                <Button>
                  <Plus className="mr-2 h-4 w-4" />
                  Add Stock
                </Button>
              </CardHeader>
              <CardContent>
                <DataTable
                  data={inventoryData}
                  columns={inventoryColumns}
                  searchKey="product_id"
                  searchPlaceholder="Search inventory..."
                />
              </CardContent>
            </Card>
          </TabsContent>

          {/* Warehouses Tab */}
          <TabsContent value="warehouses">
            <Card>
              <CardHeader>
                <CardTitle>Warehouses</CardTitle>
              </CardHeader>
              <CardContent>
                <DataTable
                  data={warehousesData}
                  columns={warehouseColumns}
                  searchKey="name"
                  searchPlaceholder="Search warehouses..."
                />
              </CardContent>
            </Card>
          </TabsContent>

          {/* Alerts Tab */}
          {lowStockItems.length > 0 && (
            <TabsContent value="alerts">
              <Card className="border-amber-200 bg-amber-50/50">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-amber-900">
                    <AlertCircle className="h-5 w-5" />
                    Low Stock Alerts
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {lowStockItems.map((item) => (
                      <div
                        key={item.id}
                        className="flex items-center justify-between rounded-lg border border-amber-200 bg-background p-4"
                      >
                        <div className="space-y-1">
                          <p className="font-medium">Product: {item.product_id?.slice(0, 8)}</p>
                          <p className="text-sm text-muted-foreground">
                            Current stock: {item.quantity || 0} units
                          </p>
                        </div>
                        <Button size="sm" variant="outline">
                          Restock
                        </Button>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          )}
        </Tabs>
      </div>
    </DashboardShell>
  )
}
