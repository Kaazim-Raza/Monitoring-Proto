'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { SidebarProvider } from '@/components/ui/sidebar'
import { AppSidebar } from '@/components/app-sidebar'
import { SidebarInset, SidebarTrigger } from '@/components/ui/sidebar'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { AlertTriangle, Activity, Building, TrendingUp } from 'lucide-react'

// Generate dummy data
const generateDeflectionData = () => {
  return Array.from({ length: 6 }, (_, i) => ({
    id: i + 1,
    value: Math.random() * 10 + 2,
    status: Math.random() > 0.8 ? 'warning' : 'normal'
  }))
}

const generateVibrationData = () => {
  return Array.from({ length: 6 }, (_, i) => ({
    id: i + 1,
    value: Math.random() * 50 + 10,
    status: Math.random() * 50 + 10 > 40 ? 'danger' : 'normal'
  }))
}

export default function Dashboard() {
  const router = useRouter()
  const [currentTime, setCurrentTime] = useState(new Date())
  const [deflectionData, setDeflectionData] = useState(generateDeflectionData())
  const [vibrationData, setVibrationData] = useState(generateVibrationData())
  const [projectHealth, setProjectHealth] = useState({
    deflection: 85,
    vibrations: 72,
    cracks: 91
  })

  useEffect(() => {
    const isAuthenticated = localStorage.getItem('isAuthenticated')
    if (!isAuthenticated) {
      router.push('/')
      return
    }

    // Update time every second
    const timeInterval = setInterval(() => {
      setCurrentTime(new Date())
    }, 1000)

    // Update data every 3 seconds
    const dataInterval = setInterval(() => {
      setDeflectionData(generateDeflectionData())
      setVibrationData(generateVibrationData())
      setProjectHealth({
        deflection: Math.floor(Math.random() * 20) + 75,
        vibrations: Math.floor(Math.random() * 30) + 65,
        cracks: Math.floor(Math.random() * 15) + 85
      })
    }, 3000)

    return () => {
      clearInterval(timeInterval)
      clearInterval(dataInterval)
    }
  }, [router])

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'danger': return 'bg-red-500'
      case 'warning': return 'bg-yellow-500'
      default: return 'bg-green-500'
    }
  }

  const getHealthColor = (value: number) => {
    if (value >= 80) return 'text-green-400'
    if (value >= 60) return 'text-yellow-400'
    return 'text-red-400'
  }

  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <header className="flex h-16 shrink-0 items-center gap-2 border-b border-[#2a2d31] px-4 bg-[#131619]">
          <SidebarTrigger className="-ml-1 text-white hover:text-gray-300" />
          <div className="flex items-center gap-4 flex-1">
            <Building className="h-6 w-6 text-white" />
            <div className="flex flex-col">
              <h1 className="text-xl font-semibold text-white">Monitoring Dashboard</h1>
              <div className="flex items-center gap-4 text-sm text-gray-400">
                <span className="font-medium">Project: Scrapper 1</span>
                <span>Location: Gulshan-e-Iqbal</span>
                <span>{currentTime.toLocaleDateString()} {currentTime.toLocaleTimeString()}</span>
              </div>
            </div>
          </div>
        </header>
        
        <div className="flex-1 space-y-4 p-4 md:p-8 pt-6 bg-[#131619] min-h-screen">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {/* Deflection Section */}
            <Card className="col-span-2 bg-[#1a1d21] border-[#2a2d31]">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-white">Deflection Points</CardTitle>
                <TrendingUp className="h-4 w-4 text-gray-400" />
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-3 gap-4">
                  {deflectionData.map((point) => (
                    <div key={point.id} className="flex flex-col items-center space-y-2">
                      <div className="text-2xl font-bold text-white">{point.value.toFixed(1)}mm</div>
                      <Badge variant={point.status === 'warning' ? 'destructive' : 'default'} className="bg-[#2a2d31] text-white border-[#3a3d41]">
                        Point {point.id}
                      </Badge>
                      <div className={`w-3 h-3 rounded-full ${getStatusColor(point.status)}`} />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Vibration Section */}
            <Card className="col-span-2 bg-[#1a1d21] border-[#2a2d31]">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-white">Vibration Points</CardTitle>
                <Activity className="h-4 w-4 text-gray-400" />
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-3 gap-4">
                  {vibrationData.map((point) => (
                    <div key={point.id} className="flex flex-col items-center space-y-2">
                      <div className={`text-2xl font-bold ${point.status === 'danger' ? 'text-red-400' : 'text-white'}`}>
                        {point.value.toFixed(1)}Hz
                      </div>
                      <Badge variant={point.status === 'danger' ? 'destructive' : 'default'} className="bg-[#2a2d31] text-white border-[#3a3d41]">
                        Point {point.id}
                      </Badge>
                      <div className={`w-3 h-3 rounded-full ${getStatusColor(point.status)}`} />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {/* Collapse Status */}
            <Card className="bg-[#1a1d21] border-[#2a2d31]">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-white">Collapse Status</CardTitle>
                <AlertTriangle className="h-4 w-4 text-gray-400" />
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="text-sm text-gray-400">Collapse Time:</div>
                  <div className="text-lg font-medium text-white">--:--</div>
                  <div className="text-sm text-gray-400">Collapse Date:</div>
                  <div className="text-lg font-medium text-white">--/--/----</div>
                  <Badge variant="outline" className="border-gray-600 text-gray-400">No Data</Badge>
                </div>
              </CardContent>
            </Card>

            {/* Project Overall Health */}
            <Card className="col-span-2 bg-[#1a1d21] border-[#2a2d31]">
              <CardHeader>
                <CardTitle className="text-sm font-medium text-white">Project Overall Health</CardTitle>
                <CardDescription className="text-gray-400">Current health metrics in percentage</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-3 gap-6">
                  <div className="flex flex-col items-center space-y-2">
                    <div className="relative w-20 h-20">
                      <svg className="w-20 h-20 transform -rotate-90" viewBox="0 0 36 36">
                        <path
                          d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                          fill="none"
                          stroke="#2a2d31"
                          strokeWidth="3"
                        />
                        <path
                          d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                          fill="none"
                          stroke="#22c55e"
                          strokeWidth="3"
                          strokeDasharray={`${projectHealth.deflection}, 100`}
                        />
                      </svg>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span className={`text-sm font-bold ${getHealthColor(projectHealth.deflection)}`}>
                          {projectHealth.deflection}%
                        </span>
                      </div>
                    </div>
                    <div className="text-sm font-medium text-white">Deflection</div>
                  </div>
                  
                  <div className="flex flex-col items-center space-y-2">
                    <div className="relative w-20 h-20">
                      <svg className="w-20 h-20 transform -rotate-90" viewBox="0 0 36 36">
                        <path
                          d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                          fill="none"
                          stroke="#2a2d31"
                          strokeWidth="3"
                        />
                        <path
                          d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                          fill="none"
                          stroke="#eab308"
                          strokeWidth="3"
                          strokeDasharray={`${projectHealth.vibrations}, 100`}
                        />
                      </svg>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span className={`text-sm font-bold ${getHealthColor(projectHealth.vibrations)}`}>
                          {projectHealth.vibrations}%
                        </span>
                      </div>
                    </div>
                    <div className="text-sm font-medium text-white">Vibrations</div>
                  </div>
                  
                  <div className="flex flex-col items-center space-y-2">
                    <div className="relative w-20 h-20">
                      <svg className="w-20 h-20 transform -rotate-90" viewBox="0 0 36 36">
                        <path
                          d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                          fill="none"
                          stroke="#2a2d31"
                          strokeWidth="3"
                        />
                        <path
                          d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                          fill="none"
                          stroke="#6b7280"
                          strokeWidth="3"
                          strokeDasharray={`${projectHealth.cracks}, 100`}
                        />
                      </svg>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span className={`text-sm font-bold ${getHealthColor(projectHealth.cracks)}`}>
                          {projectHealth.cracks}%
                        </span>
                      </div>
                    </div>
                    <div className="text-sm font-medium text-white">Cracks</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}
