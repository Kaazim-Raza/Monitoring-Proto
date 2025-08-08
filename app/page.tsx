'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Alert, AlertDescription } from '@/components/ui/alert'

export default function LoginPage() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const router = useRouter()

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    
    // Dummy credentials
    if (username === 'admin' && password === 'password') {
      localStorage.setItem('isAuthenticated', 'true')
      router.push('/dashboard')
    } else {
      setError('Invalid credentials. Use username: admin, password: password')
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#131619]">
      <Card className="w-full max-w-md bg-[#1a1d21] border-[#2a2d31]">
        <CardHeader className="space-y-1">
          <CardTitle className="text-2xl font-bold text-center text-white">Infrastructure Monitor</CardTitle>
          <CardDescription className="text-center text-gray-400">
            Sign in to access the monitoring dashboard
          </CardDescription>
        </CardHeader>
        <CardContent className="p-6">
          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="username" className="text-gray-200">Username</Label>
              <Input
                id="username"
                type="text"
                placeholder="Enter username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
                className="bg-[#2a2d31] border-[#3a3d41] text-white placeholder:text-gray-500"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password" className="text-gray-200">Password</Label>
              <Input
                id="password"
                type="password"
                placeholder="Enter password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="bg-[#2a2d31] border-[#3a3d41] text-white placeholder:text-gray-500"
              />
            </div>
            {error && (
              <Alert variant="destructive" className="bg-red-900/20 border-red-800">
                <AlertDescription className="text-red-400">{error}</AlertDescription>
              </Alert>
            )}
            <Button type="submit" className="w-full bg-white text-black hover:bg-gray-200">
              Sign In
            </Button>
          </form>
          {/* <div className="mt-4 p-3 bg-[#2a2d31] rounded-md border border-[#3a3d41]">
            <p className="text-sm text-gray-400 text-center">
              <strong className="text-white">Demo Credentials:</strong><br />
              Username: admin<br />
              Password: password
            </p>
          </div> */}
        </CardContent>
      </Card>
    </div>
  )
}
