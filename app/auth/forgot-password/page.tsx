'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { AlertCircle, Loader2, CheckCircle, ArrowLeft } from 'lucide-react'
import { Alert, AlertDescription } from '@/components/ui/alert'

export default function ForgotPasswordPage() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)
  const [email, setEmail] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError('')
    setSuccess(false)

    if (!email) {
      setError('Email is required')
      setIsLoading(false)
      return
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Please enter a valid email address')
      setIsLoading(false)
      return
    }

    try {
      await new Promise((resolve) => setTimeout(resolve, 2000))
      setSuccess(true)
      setEmail('')
    } catch (err) {
      setError('Failed to send reset link. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 px-4">
      <div className="w-full max-w-md">
        {/* Logo Section */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-white text-slate-900 font-bold text-lg">
              TS
            </div>
          </div>
          <h1 className="text-3xl font-bold text-white">The Signage</h1>
          <p className="text-slate-400 mt-1">Operations Platform</p>
        </div>

        {/* Reset Password Card */}
        <Card className="border-slate-700 bg-slate-800">
          <CardHeader className="space-y-1">
            <CardTitle className="text-2xl">Reset Password</CardTitle>
            <CardDescription>
              Enter your email address and we'll send you a link to reset your password
            </CardDescription>
          </CardHeader>
          <CardContent>
            {success ? (
              <div className="space-y-4">
                <Alert className="bg-green-950 border-green-900">
                  <CheckCircle className="h-4 w-4 text-green-500" />
                  <AlertDescription className="text-green-200">
                    Password reset link sent successfully!
                  </AlertDescription>
                </Alert>

                <div className="bg-slate-700/50 border border-slate-600 rounded-lg p-4 space-y-2">
                  <p className="text-sm text-slate-300">
                    We've sent a password reset link to your email address. Please check your
                    inbox and follow the instructions to reset your password.
                  </p>
                  <p className="text-xs text-slate-400">
                    Don't see the email? Check your spam folder or request a new link.
                  </p>
                </div>

                <div className="space-y-2 pt-4">
                  <Button
                    onClick={() => {
                      setSuccess(false)
                      setEmail('')
                    }}
                    variant="outline"
                    className="w-full border-slate-600 text-slate-200 hover:bg-slate-700 hover:text-white"
                  >
                    Try Another Email
                  </Button>
                  <Link href="/auth/login" className="block">
                    <Button
                      type="button"
                      className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 h-10"
                    >
                      Back to Login
                    </Button>
                  </Link>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                {error && (
                  <Alert variant="destructive" className="bg-red-950 border-red-900">
                    <AlertCircle className="h-4 w-4" />
                    <AlertDescription>{error}</AlertDescription>
                  </Alert>
                )}

                <div className="space-y-2">
                  <Label htmlFor="email" className="text-slate-200">
                    Email Address
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="admin@signage-ops.com"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value)
                      setError('')
                    }}
                    disabled={isLoading}
                    className="border-slate-600 bg-slate-700 text-white placeholder:text-slate-400 focus:border-white"
                  />
                </div>

                <Button
                  type="submit"
                  disabled={isLoading}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 h-10"
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Sending Reset Link...
                    </>
                  ) : (
                    'Send Reset Link'
                  )}
                </Button>

                <div className="pt-4">
                  <Link href="/auth/login" className="flex items-center justify-center gap-2 text-sm text-blue-400 hover:text-blue-300 font-medium">
                    <ArrowLeft className="h-4 w-4" />
                    Back to Login
                  </Link>
                </div>
              </form>
            )}
          </CardContent>
        </Card>

        {/* Footer */}
        <div className="mt-8 text-center text-xs text-slate-500">
          <p>© 2026 The Signage Operations Platform. All rights reserved.</p>
          <div className="flex justify-center gap-4 mt-3">
            <Link href="#" className="hover:text-slate-400">
              Privacy
            </Link>
            <Link href="#" className="hover:text-slate-400">
              Terms
            </Link>
            <Link href="#" className="hover:text-slate-400">
              Support
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
