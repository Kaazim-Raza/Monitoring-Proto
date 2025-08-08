'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { SidebarProvider } from '@/components/ui/sidebar'
import { AppSidebar } from '@/components/app-sidebar'
import { SidebarInset, SidebarTrigger } from '@/components/ui/sidebar'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Line, LineChart, ResponsiveContainer, XAxis, YAxis, CartesianGrid } from 'recharts'
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart'
import { Building } from 'lucide-react'

export default function RealtimeCharts() {
  const router = useRouter()
  const [currentTime, setCurrentTime] = useState(new Date())
  const [deflectionCharts, setDeflectionCharts] = useState(() => 
    Array.from({ length: 6 }, () => 
      Array.from({ length: 20 }, (_, i) => ({
        time: i,
        value: Math.random() * 10 + 15
      }))
    )
  )
  const [vibrationCharts, setVibrationCharts] = useState(() => 
    Array.from({ length: 6 }, () => 
      Array.from({ length: 20 }, (_, i) => ({
        time: i,
        value: Math.random() * 20 + 25
      }))
    )
  )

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

    // Update charts every 500ms for smooth movement
    const chartInterval = setInterval(() => {
      setDeflectionCharts(prev => 
        prev.map(chart => {
          const newChart = [...chart.slice(1)]
          const lastTime = chart[chart.length - 1].time
          newChart.push({
            time: lastTime + 1,
            value: Math.random() * 10 + 15
          })
          return newChart
        })
      )
      
      setVibrationCharts(prev => 
        prev.map(chart => {
          const newChart = [...chart.slice(1)]
          const lastTime = chart[chart.length - 1].time
          newChart.push({
            time: lastTime + 1,
            value: Math.random() * 20 + 25
          })
          return newChart
        })
      )
    }, 500)

    return () => {
      clearInterval(timeInterval)
      clearInterval(chartInterval)
    }
  }, [router])

  const chartConfig = {
    value: {
      label: "Value",
      color: "#ffffff",
    },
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
              <h1 className="text-xl font-semibold text-white">Real-time Charts</h1>
              <div className="flex items-center gap-4 text-sm text-gray-400">
                <span className="font-medium">Project: Scrapper 1</span>
                <span>Location: Gulshan-e-Iqbal</span>
                <span>{currentTime.toLocaleDateString()} {currentTime.toLocaleTimeString()}</span>
              </div>
            </div>
          </div>
        </header>
        
        <div className="flex-1 space-y-4 p-4 md:p-8 pt-6 bg-[#131619] min-h-screen">
          <Tabs defaultValue="deflection" className="space-y-4">
            <TabsList className="grid w-full grid-cols-2 bg-[#1a1d21] border border-[#2a2d31]">
              <TabsTrigger 
                value="deflection" 
                className="data-[state=active]:bg-[#3a3d41] data-[state=active]:text-white text-gray-400"
              >
                Deflection Charts
              </TabsTrigger>
              <TabsTrigger 
                value="vibration" 
                className="data-[state=active]:bg-[#3a3d41] data-[state=active]:text-white text-gray-400"
              >
                Vibration Charts
              </TabsTrigger>
            </TabsList>
            
            <TabsContent value="deflection" className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {deflectionCharts.map((data, index) => (
                  <Card key={index} className="bg-[#1a1d21] border-[#2a2d31]">
                    <CardHeader className="pb-2">
                      <CardTitle className="text-sm font-medium text-white">
                        Deflection Point {index + 1}
                      </CardTitle>
                      <div className="text-xs text-gray-400">Last 24 Hours <span className="text-green-500">+10%</span></div>
                    </CardHeader>
                    <CardContent className="p-3">
                      <ChartContainer config={chartConfig} className="h-[180px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                          <LineChart data={data} margin={{ top: 5, right: 5, left: 5, bottom: 5 }}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#2a2d31" />
                            <XAxis dataKey="time" hide />
                            <YAxis hide />
                            <ChartTooltip content={<ChartTooltipContent />} />
                            <Line
                              type="monotone"
                              dataKey="value"
                              stroke="#ffffff"
                              strokeWidth={2}
                              dot={false}
                              animationDuration={300}
                            />
                          </LineChart>
                        </ResponsiveContainer>
                      </ChartContainer>
                      <div className="mt-2 text-center">
                        <span className="text-xl font-bold text-white">
                          {data[data.length - 1]?.value.toFixed(2)} in
                        </span>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>
            
            <TabsContent value="vibration" className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {vibrationCharts.map((data, index) => (
                  <Card key={index} className="bg-[#1a1d21] border-[#2a2d31]">
                    <CardHeader className="pb-2">
                      <CardTitle className="text-sm font-medium text-white">
                        Vibration Point {index + 1}
                      </CardTitle>
                      <div className="text-xs text-gray-400">Last 24 Hours <span className="text-red-500">-5%</span></div>
                    </CardHeader>
                    <CardContent className="p-3">
                      <ChartContainer config={chartConfig} className="h-[180px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                          <LineChart data={data} margin={{ top: 5, right: 5, left: 5, bottom: 5 }}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#2a2d31" />
                            <XAxis dataKey="time" hide />
                            <YAxis hide />
                            <ChartTooltip content={<ChartTooltipContent />} />
                            <Line
                              type="monotone"
                              dataKey="value"
                              stroke="#ffffff"
                              strokeWidth={2}
                              dot={false}
                              animationDuration={300}
                            />
                          </LineChart>
                        </ResponsiveContainer>
                      </ChartContainer>
                      <div className="mt-2 text-center">
                        <span className="text-xl font-bold text-white">
                          {(data[data.length - 1]?.value / 1000).toFixed(3)} m/s²
                        </span>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}
