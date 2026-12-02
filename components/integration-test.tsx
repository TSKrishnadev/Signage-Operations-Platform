'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { CheckCircle, AlertTriangle, Loader2 } from 'lucide-react'

interface TestResult {
  name: string
  status: 'idle' | 'loading' | 'success' | 'error'
  message?: string
  duration?: number
}

export function IntegrationTest() {
  const [results, setResults] = useState<TestResult[]>([
    { name: 'Supabase Connection', status: 'idle' },
    { name: 'Server Actions', status: 'idle' },
    { name: 'API Layer', status: 'idle' },
    { name: 'Create Customer (Test)', status: 'idle' },
    { name: 'Read Customer (Test)', status: 'idle' },
    { name: 'Update Customer (Test)', status: 'idle' },
  ])

  const updateResult = (name: string, updates: Partial<TestResult>) => {
    setResults((prev) =>
      prev.map((r) => (r.name === name ? { ...r, ...updates } : r))
    )
  }

  async function runTests() {
    // Test 1: Supabase Connection
    updateResult('Supabase Connection', { status: 'loading' })
    try {
      const startTime = Date.now()
      const { createClient } = await import('@supabase/supabase-js')
      const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
      const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

      if (!supabaseUrl || !supabaseAnonKey) {
        throw new Error('Missing Supabase environment variables')
      }

      const supabase = createClient(supabaseUrl, supabaseAnonKey)
      const { data, error } = await supabase.from('customers').select('count', { count: 'exact' })

      if (error) throw error

      updateResult('Supabase Connection', {
        status: 'success',
        message: 'Connected successfully',
        duration: Date.now() - startTime,
      })
    } catch (error) {
      updateResult('Supabase Connection', {
        status: 'error',
        message: (error as Error).message,
      })
    }

    // Test 2: Server Actions Available
    updateResult('Server Actions', { status: 'loading' })
    try {
      const startTime = Date.now()
      const actions = await import('@/app/actions')
      const requiredActions = [
        'createCustomerAction',
        'updateCustomerAction',
        'deleteCustomerAction',
        'createProjectAction',
      ]

      const missingActions = requiredActions.filter(
        (action) => !(action in actions)
      )

      if (missingActions.length > 0) {
        throw new Error(`Missing actions: ${missingActions.join(', ')}`)
      }

      updateResult('Server Actions', {
        status: 'success',
        message: `${requiredActions.length} actions available`,
        duration: Date.now() - startTime,
      })
    } catch (error) {
      updateResult('Server Actions', {
        status: 'error',
        message: (error as Error).message,
      })
    }

    // Test 3: API Layer
    updateResult('API Layer', { status: 'loading' })
    try {
      const startTime = Date.now()
      const api = await import('@/lib/api')
      const requiredFunctions = [
        'getCustomers',
        'createCustomer',
        'updateCustomer',
        'deleteCustomer',
      ]

      const missingFunctions = requiredFunctions.filter(
        (fn) => !(fn in api)
      )

      if (missingFunctions.length > 0) {
        throw new Error(`Missing functions: ${missingFunctions.join(', ')}`)
      }

      updateResult('API Layer', {
        status: 'success',
        message: `${requiredFunctions.length} functions available`,
        duration: Date.now() - startTime,
      })
    } catch (error) {
      updateResult('API Layer', {
        status: 'error',
        message: (error as Error).message,
      })
    }

    // Test 4: Create Customer
    updateResult('Create Customer (Test)', { status: 'loading' })
    try {
      const startTime = Date.now()
      const testEmail = `test-${Date.now()}@example.com`
      const formData = new FormData()
      formData.append('name', 'Integration Test Customer')
      formData.append('email', testEmail)
      formData.append('phone', '555-0123')
      formData.append('city', 'San Francisco')

      const { createCustomerAction } = await import('@/app/actions')
      const result = await createCustomerAction(formData)

      if (!result.success) {
        throw new Error(result.error || 'Failed to create customer')
      }

      updateResult('Create Customer (Test)', {
        status: 'success',
        message: `Customer created: ${result.data?.id?.slice(0, 8)}...`,
        duration: Date.now() - startTime,
      })

      // Store the test customer ID for next tests
      ;(window as any).testCustomerId = result.data?.id
    } catch (error) {
      updateResult('Create Customer (Test)', {
        status: 'error',
        message: (error as Error).message,
      })
    }

    // Test 5: Read Customer
    updateResult('Read Customer (Test)', { status: 'loading' })
    try {
      const startTime = Date.now()
      const customerId = (window as any).testCustomerId

      if (!customerId) {
        throw new Error('No test customer ID available (creation failed?)')
      }

      const { getCustomerById } = await import('@/lib/api')
      const customer = await getCustomerById(customerId)

      updateResult('Read Customer (Test)', {
        status: 'success',
        message: `Read customer: ${customer.name}`,
        duration: Date.now() - startTime,
      })
    } catch (error) {
      updateResult('Read Customer (Test)', {
        status: 'error',
        message: (error as Error).message,
      })
    }

    // Test 6: Update Customer
    updateResult('Update Customer (Test)', { status: 'loading' })
    try {
      const startTime = Date.now()
      const customerId = (window as any).testCustomerId

      if (!customerId) {
        throw new Error('No test customer ID available')
      }

      const { updateCustomerAction } = await import('@/app/actions')
      const formData = new FormData()
      formData.append('name', 'Updated Integration Test')
      formData.append('email', `test-${Date.now()}@example.com`)
      formData.append('status', 'active')

      const result = await updateCustomerAction(customerId, formData)

      if (!result.success) {
        throw new Error(result.error || 'Failed to update customer')
      }

      updateResult('Update Customer (Test)', {
        status: 'success',
        message: `Customer updated successfully`,
        duration: Date.now() - startTime,
      })
    } catch (error) {
      updateResult('Update Customer (Test)', {
        status: 'error',
        message: (error as Error).message,
      })
    }
  }

  return (
    <div className="w-full space-y-4">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-lg">Integration Health Check</CardTitle>
          <Button onClick={runTests} size="sm">
            Run Tests
          </Button>
        </CardHeader>
        <CardContent className="space-y-3">
          {results.map((result) => (
            <div
              key={result.name}
              className="flex items-center justify-between rounded-lg border p-3"
            >
              <div className="flex items-center gap-3">
                {result.status === 'loading' && (
                  <Loader2 className="h-4 w-4 animate-spin text-blue-500" />
                )}
                {result.status === 'success' && (
                  <CheckCircle className="h-4 w-4 text-green-500" />
                )}
                {result.status === 'error' && (
                  <AlertTriangle className="h-4 w-4 text-red-500" />
                )}
                {result.status === 'idle' && (
                  <div className="h-4 w-4 rounded-full bg-gray-300" />
                )}
                <div>
                  <p className="text-sm font-medium">{result.name}</p>
                  {result.message && (
                    <p className="text-xs text-muted-foreground">
                      {result.message}
                    </p>
                  )}
                </div>
              </div>
              <div className="text-right">
                <Badge
                  variant={
                    result.status === 'success'
                      ? 'default'
                      : result.status === 'error'
                        ? 'destructive'
                        : result.status === 'loading'
                          ? 'secondary'
                          : 'outline'
                  }
                >
                  {result.status === 'idle'
                    ? 'Idle'
                    : result.status === 'loading'
                      ? 'Testing...'
                      : result.status === 'success'
                        ? 'Passed'
                        : 'Failed'}
                </Badge>
                {result.duration && (
                  <p className="text-xs text-muted-foreground">
                    {result.duration}ms
                  </p>
                )}
              </div>
            </div>
          ))}

          {results.some((r) => r.status === 'error') && (
            <Alert variant="destructive">
              <AlertTriangle className="h-4 w-4" />
              <AlertDescription>
                Some tests failed. Check the details above and see the
                INTEGRATION_TESTING_GUIDE.md for troubleshooting.
              </AlertDescription>
            </Alert>
          )}

          {results.every((r) => r.status === 'success') &&
            results.some((r) => r.status === 'success') && (
              <Alert>
                <CheckCircle className="h-4 w-4" />
                <AlertDescription>
                  All integration tests passed! Your frontend-backend connection
                  is working correctly.
                </AlertDescription>
              </Alert>
            )}
        </CardContent>
      </Card>
    </div>
  )
}
