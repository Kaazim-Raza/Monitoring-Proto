'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { SidebarProvider } from '@/components/ui/sidebar'
import { AppSidebar } from '@/components/app-sidebar'
import { SidebarInset, SidebarTrigger } from '@/components/ui/sidebar'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { MapPin, Navigation, Clock, Building } from 'lucide-react'

export default function Location() {
  const router = useRouter()
  const [currentTime, setCurrentTime] = useState(new Date())

  useEffect(() => {
    const isAuthenticated = localStorage.getItem('isAuthenticated')
    if (!isAuthenticated) {
      router.push('/')
    }
  }, [router])

  useEffect(() => {
    const timeInterval = setInterval(() => {
      setCurrentTime(new Date())
    }, 1000)
    
    return () => clearInterval(timeInterval)
  }, [])

  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset className="bg-gradient-to-br from-blue-900 via-blue-800 to-blue-700 min-h-screen">
        <header className="flex h-16 shrink-0 items-center gap-2 border-b border-[#2a2d31] px-4 bg-[#131619]">
          <SidebarTrigger className="-ml-1 text-white hover:text-gray-300" />
          <div className="flex items-center gap-4 flex-1">
            <Building className="h-6 w-6 text-white" />
            <div className="flex flex-col">
              <h1 className="text-xl font-semibold text-white">Location Monitoring</h1>
              <div className="flex items-center gap-4 text-sm text-gray-400">
                <span className="font-medium">Project: Scrapper 1</span>
                <span>Location: Gulshan-e-Iqbal</span>
                <span>{currentTime.toLocaleDateString()} {currentTime.toLocaleTimeString()}</span>
              </div>
            </div>
          </div>
        </header>
        
        <div className="flex-1 space-y-4 p-4 md:p-8 pt-6 bg-[#131619] min-h-screen">
          <div className="grid gap-6 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <Card className="bg-[#1a1d21] border-[#2a2d31]">
                <CardHeader>
                  <CardTitle className="text-white">Project Location - Karachi</CardTitle>
                  <CardDescription className="text-gray-400">
                    Real-time monitoring location in Karachi, Pakistan
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="aspect-video bg-gray-100 rounded-lg flex items-center justify-center relative overflow-hidden">
                    {/* <iframe
                      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d462560.6174089265!2d67.01492455!3d24.8607343!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3eb33e06651d4bbf%3A0x9cf92f44555a0c23!2sKarachi%2C%20Karachi%20City%2C%20Sindh%2C%20Pakistan!5e0!3m2!1sen!2s!4v1699999999999!5m2!1sen!2s"
                      width="100%"
                      height="100%"
                      style={{ border: 0 }}
                      allowFullScreen
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      className="rounded-lg"
                    /> */}
                    <iframe
                      src="https://www.google.com/maps?q=24.9206,67.0852&hl=en&z=15&output=embed"
                      width="100%"
                      height="100%"
                      style={{ border: 0 }}
                      allowFullScreen
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      className="rounded-lg"
                    />

                  </div>
                </CardContent>
              </Card>
            </div>
            
            <div className="space-y-4">
              <Card className="bg-[#1a1d21] border-[#2a2d31]">
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2 text-white">
                    <MapPin className="h-5 w-5 text-white" />
                    Location Details
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-400">City:</span>
                      <span className="text-sm font-medium text-white">Karachi</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-400">Province:</span>
                      <span className="text-sm font-medium text-white">Sindh</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-400">Country:</span>
                      <span className="text-sm font-medium text-white">Pakistan</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-400">Coordinates:</span>
                      <span className="text-sm font-medium text-white">24.8607°N, 67.0011°E</span>
                    </div>
                  </div>
                  <Badge variant="outline" className="w-full justify-center text-white border-gray-600">
                    <Navigation className="h-3 w-3 mr-1 text-white" />
                    Active Monitoring
                  </Badge>
                </CardContent>
              </Card>
              
              <Card className="bg-[#1a1d21] border-[#2a2d31]">
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2 text-white">
                    <Clock className="h-5 w-5 text-white" />
                    Monitoring Status
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-400">GPS Signal:</span>
                    <Badge variant="default" className="bg-[#2a2d31] text-white border-[#3a3d41]">Strong</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-400">Last Update:</span>
                    <span className="text-sm text-gray-400">
                      {new Date().toLocaleTimeString()}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-400">Monitoring Since:</span>
                    <span className="text-sm text-gray-400">Jan 2024</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-400">Zone:</span>
                    <Badge variant="secondary" className="text-blue-100">Urban</Badge>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}
