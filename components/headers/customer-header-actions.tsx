'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { ArrowLeft } from 'lucide-react'
import { EditCustomerDialog } from '@/components/dialogs/edit-customer-dialog'
import { DeleteConfirmationDialog } from '@/components/dialogs/delete-confirmation-dialog'
import { deleteCustomerAction } from '@/app/actions'

interface CustomerHeaderActionsProps {
  customerId: string
  customerName: string
}

export function CustomerHeaderActions({ customerId, customerName }: CustomerHeaderActionsProps) {
  const router = useRouter()

  const handleDelete = async () => {
    const result = await deleteCustomerAction(customerId)
    if (!result.success) throw new Error(result.error)
    router.push('/customers')
  }

  return (
    <div className="flex items-center justify-between">
      <Button variant="ghost" asChild>
        <Link href="/customers">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Customers
        </Link>
      </Button>
      <div className="flex gap-2">
        <EditCustomerDialog customer={{ id: customerId, name: customerName }} />
        <DeleteConfirmationDialog
          title="Delete Customer"
          description={`Are you sure you want to delete "${customerName}"? This action cannot be undone and will also delete all associated projects and installations.`}
          onConfirm={handleDelete}
        />
      </div>
    </div>
  )
}