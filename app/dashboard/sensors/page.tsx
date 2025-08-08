'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { SidebarProvider } from '@/components/ui/sidebar'
import { AppSidebar } from '@/components/app-sidebar'
import { SidebarInset, SidebarTrigger } from '@/components/ui/sidebar'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Activity, Zap, Wifi, Battery, Building } from 'lucide-react'

const generateSensorData = (type: string, count: number) => {
  return Array.from({ length: count }, (_, i) => ({
    id: i + 1,
    name: `${type} Sensor ${i + 1}`,
    status: 'Active',
    battery: Math.floor(Math.random() * 30) + 70,
    signal: Math.floor(Math.random() * 20) + 80,
    lastReading: new Date(Date.now() - Math.random() * 3600000).toLocaleTimeString(),
    value: type === 'Deflection' 
      ? (Math.random() * 10 + 2).toFixed(1) + 'mm'
      : (Math.random() * 50 + 10).toFixed(1) + 'Hz'
  }))
}

export default function SensorsStatus() {
  const router = useRouter()
  const [deflectionSensors, setDeflectionSensors] = useState(generateSensorData('Deflection', 6))
  const [vibrationSensors, setVibrationSensors] = useState(generateSensorData('Vibration', 6))
  const [currentTime, setCurrentTime] = useState(new Date())

  useEffect(() => {
    const isAuthenticated = localStorage.getItem('isAuthenticated')
    if (!isAuthenticated) {
      router.push('/')
      return
    }

    // Update sensor data every 5 seconds
    const interval = setInterval(() => {
      setDeflectionSensors(generateSensorData('Deflection', 6))
      setVibrationSensors(generateSensorData('Vibration', 6))
    }, 5000)

    const timeInterval = setInterval(() => {
      setCurrentTime(new Date())
    }, 1000)

    return () => {
      clearInterval(interval)
      clearInterval(timeInterval)
    }
  }, [router])

  const SensorCard = ({ sensor, type }: { sensor: any, type: string }) => (
    <Card className="bg-[#1a1d21] border-[#2a2d31]">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-sm font-medium flex items-center gap-2 text-white">
            {type === 'Deflection' ? <Activity className="h-4 w-4" /> : <Zap className="h-4 w-4" />}
            {sensor.name}
          </CardTitle>
          <Badge variant="default" className="text-xs bg-[#2a2d31] text-white border-[#3a3d41]">
            {sensor.status}
          </Badge>
        </div>
        <CardDescription className="text-lg font-bold text-white">
          {sensor.value}
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm text-gray-400">
            <span className="flex items-center gap-1">
              <Battery className="h-3 w-3 text-gray-400" />
              Battery
            </span>
            <span>{sensor.battery}%</span>
          </div>
          <Progress value={sensor.battery} className="h-2 bg-[#2a2d31]" />
        </div>
        
        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm text-gray-400">
            <span className="flex items-center gap-1">
              <Wifi className="h-3 w-3 text-gray-400" />
              Signal
            </span>
            <span>{sensor.signal}%</span>
          </div>
          <Progress value={sensor.signal} className="h-2 bg-[#2a2d31]" />
        </div>
        
        <div className="pt-2 border-t border-[#2a2d31]">
          <div className="flex justify-between text-xs text-gray-400">
            <span>Last Reading:</span>
            <span>{sensor.lastReading}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  )

  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <header className="flex h-16 shrink-0 items-center gap-2 border-b border-[#2a2d31] px-4 bg-[#131619]">
          <SidebarTrigger className="-ml-1 text-white hover:text-gray-300" />
          <div className="flex items-center gap-4 flex-1">
            <Building className="h-6 w-6 text-white" />
            <div className="flex flex-col">
              <h1 className="text-xl font-semibold text-white">Sensors Status</h1>
              <div className="flex items-center gap-4 text-sm text-gray-400">
                <span className="font-medium">Project: Scrapper 1</span>
                <span>Location: Gulshan-e-Iqbal</span>
                <span>{currentTime.toLocaleDateString()} {currentTime.toLocaleTimeString()}</span>
              </div>
            </div>
          </div>
        </header>
        
        <div className="flex-1 space-y-6 p-4 md:p-8 pt-6 bg-[#131619] min-h-screen">
          {/* Deflection Sensors */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Activity className="h-5 w-5 text-white" />
              <h2 className="text-lg font-semibold text-white">Deflection Sensors</h2>
              <Badge variant="outline" className="text-white border-gray-600">{deflectionSensors.length} Active</Badge>
            </div>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {deflectionSensors.map((sensor) => (
                <SensorCard key={sensor.id} sensor={sensor} type="Deflection" />
              ))}
            </div>
          </div>
          
          {/* Vibration Sensors */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Zap className="h-5 w-5 text-white" />
              <h2 className="text-lg font-semibold text-white">Vibration Sensors</h2>
              <Badge variant="outline" className="text-white border-gray-600">{vibrationSensors.length} Active</Badge>
            </div>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {vibrationSensors.map((sensor) => (
                <SensorCard key={sensor.id} sensor={sensor} type="Vibration" />
              ))}
            </div>
          </div>
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}
