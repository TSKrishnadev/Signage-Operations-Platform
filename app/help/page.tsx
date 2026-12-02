'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import Link from 'next/link'

export default function HelpPage() {
  return (
    <div className="container mx-auto py-8 space-y-6">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold">Finding IDs in the System</h1>
        <p className="text-muted-foreground">
          This guide shows you where to find the various IDs needed when creating or updating records.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              Project ID
              <Badge variant="outline">Projects</Badge>
            </CardTitle>
            <CardDescription>Needed when creating products</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <div>
              <strong>Where to find:</strong>
              <ul className="list-disc list-inside text-sm text-muted-foreground mt-1 space-y-1">
                <li>Go to <Link href="/projects" className="text-blue-600 hover:underline">Projects page</Link></li>
                <li>Look at the "Project ID" column in the table - shows the full ID</li>
                <li><strong>Click on any ID</strong> to copy it to clipboard</li>
                <li>Click on any project to see the full ID in the header</li>
              </ul>
            </div>
            <div className="bg-muted p-2 rounded text-xs font-mono">
              <strong>✨ NEW:</strong> Full IDs are now displayed! Click any ID to copy it.
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              Product ID
              <Badge variant="outline">Products</Badge>
            </CardTitle>
            <CardDescription>Needed when creating installations and manufacturing batches</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <div>
              <strong>Where to find:</strong>
              <ul className="list-disc list-inside text-sm text-muted-foreground mt-1 space-y-1">
                <li>Go to <Link href="/products" className="text-blue-600 hover:underline">Products page</Link></li>
                <li>Look at the "Product ID" column - shows the full ID</li>
                <li><strong>Click on any ID</strong> to copy it to clipboard</li>
                <li>Click on any product to see the full ID in the details</li>
              </ul>
            </div>
            <div className="bg-muted p-2 rounded text-xs font-mono">
              <strong>✨ NEW:</strong> Full IDs are now displayed! Click any ID to copy it.
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              Customer ID
              <Badge variant="outline">Customers</Badge>
            </CardTitle>
            <CardDescription>Needed when creating projects and installations</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <div>
              <strong>Where to find:</strong>
              <ul className="list-disc list-inside text-sm text-muted-foreground mt-1 space-y-1">
                <li>Go to <Link href="/customers" className="text-blue-600 hover:underline">Customers page</Link></li>
                <li>Look at the "Customer ID" column - shows the full ID</li>
                <li><strong>Click on any ID</strong> to copy it to clipboard</li>
                <li>Click on any customer to see the full ID in their profile</li>
              </ul>
            </div>
            <div className="bg-muted p-2 rounded text-xs font-mono">
              <strong>✨ NEW:</strong> Full IDs are now displayed! Click any ID to copy it.
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              Installation ID
              <Badge variant="outline">Installations</Badge>
            </CardTitle>
            <CardDescription>Used for maintenance requests and tracking</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <div>
              <strong>Where to find:</strong>
              <ul className="list-disc list-inside text-sm text-muted-foreground mt-1 space-y-1">
                <li>Go to <Link href="/installations" className="text-blue-600 hover:underline">Installations page</Link></li>
                <li>Click on any installation to see the full ID</li>
                <li>IDs are shown in the URL and page header</li>
              </ul>
            </div>
            <div className="bg-muted p-2 rounded text-xs font-mono">
              Example: 012e3456-e89b-12d3-a456-426614174003
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              Batch ID
              <Badge variant="outline">Manufacturing</Badge>
            </CardTitle>
            <CardDescription>Used for tracking production batches</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <div>
              <strong>Where to find:</strong>
              <ul className="list-disc list-inside text-sm text-muted-foreground mt-1 space-y-1">
                <li>Go to <Link href="/manufacturing" className="text-blue-600 hover:underline">Manufacturing page</Link></li>
                <li>Click on any batch to see the full ID</li>
                <li>Batch codes are also displayed in the table</li>
              </ul>
            </div>
            <div className="bg-muted p-2 rounded text-xs font-mono">
              Example: 345e6789-e89b-12d3-a456-426614174004
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              Team ID
              <Badge variant="outline">Teams</Badge>
            </CardTitle>
            <CardDescription>Used for assigning installations</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <div>
              <strong>Where to find:</strong>
              <ul className="list-disc list-inside text-sm text-muted-foreground mt-1 space-y-1">
                <li>Go to <Link href="/teams" className="text-blue-600 hover:underline">Teams page</Link></li>
                <li>Click on any team to see the full ID</li>
                <li>Team names and IDs are listed in the table</li>
              </ul>
            </div>
            <div className="bg-muted p-2 rounded text-xs font-mono">
              Example: 678e9012-e89b-12d3-a456-426614174005
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>💡 Quick Tips</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <ul className="list-disc list-inside space-y-2 text-sm">
            <li><strong>✨ Click to Copy:</strong> Simply click on any ID in the tables to copy the full ID to your clipboard</li>
            <li><strong>Full Display:</strong> All IDs are now shown in full (no more truncation)</li>
            <li><strong>Hover Effect:</strong> IDs highlight when you hover over them - click to copy</li>
            <li><strong>Detail Pages:</strong> Click on any entity to see the complete ID in the detail page header</li>
            <li><strong>URL Method:</strong> The ID is also visible in the browser URL when viewing any detail page</li>
            <li><strong>Search:</strong> Use the search functionality to quickly find specific entities</li>
          </ul>
        </CardContent>
      </Card>
    </div>
  )
}
