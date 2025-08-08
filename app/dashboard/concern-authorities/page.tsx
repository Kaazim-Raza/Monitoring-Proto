'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { SidebarProvider } from '@/components/ui/sidebar'
import { AppSidebar } from '@/components/app-sidebar'
import { SidebarInset, SidebarTrigger } from '@/components/ui/sidebar'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Phone, Mail, MapPin, Building } from 'lucide-react'
import Image from 'next/image'

const authorities = [
  {
    name: 'CHHIPA Welfare Association',
    description: 'Humanitarian services and emergency response',
    phone: '1020',
    email: 'info@chhipa.org',
    image: '/images/chhipa-logo.jpg',
    // vehicleImage: '/images/chhipa-ambulance.jpg',
    status: 'Active'
  },
  {
    name: 'Sindh Police',
    description: 'Law enforcement and public safety',
    phone: '15',
    email: 'info@sindhpolice.gov.pk',
    image: '/images/sindh-police.jpg',
    status: 'Active'
  },
  {
    name: 'Sindh Emergency Service (Rescue 1122)',
    description: 'Emergency rescue and medical services',
    phone: '1122',
    email: 'info@rescue1122.gov.pk',
    image: '/images/rescue-1122.jpg',
    status: 'Active'
  },
  {
    name: 'Chippa Sahab',
    description: 'Cake pr mera nam nazar aye aesay lkhna',
    phone: '+92-21-XXXXXXX',
    email: 'official@sindh.gov.pk',
    image: '/images/authority-official.jpg',
    status: 'Available'
  },
  {
    name: 'Military Personnel',
    description: 'Defense and security coordination',
    phone: 'Classified',
    email: 'security@defense.pk',
    image: '/images/chopper.jpeg',
    status: 'On Duty'
  },
    {
    name: 'NDMA',
    description: 'National Disaster Management Authority',
    phone: 'Classified',
    email: 'ndma@furqanconstruction.pk',
    image: '/images/ndma.png',
    status: 'On Duty'
  }
]

export default function ConcernAuthorities() {
  const router = useRouter()

  useEffect(() => {
    const isAuthenticated = localStorage.getItem('isAuthenticated')
    if (!isAuthenticated) {
      router.push('/')
    }
  }, [router])

  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset className="bg-gradient-to-br from-[#1a1d21] via-[#2a2d31] to-[#3a3d41] min-h-screen">
        <header className="flex h-16 shrink-0 items-center gap-2 border-b border-[#2a2d31] px-4 bg-[#131619]">
          <SidebarTrigger className="-ml-1 text-white hover:text-gray-300" />
          <div className="flex items-center gap-4 flex-1">
            <Building className="h-6 w-6 text-white" />
            <div className="flex flex-col">
              <h1 className="text-xl font-semibold text-white">Concern Authorities</h1>
              <div className="flex items-center gap-4 text-sm text-gray-400">
                <span className="font-medium">Project: Scrapper 1</span>
                <span>Location: Gulshan-e-Iqbal</span>
              </div>
            </div>
          </div>
        </header>
        
        <div className="flex-1 space-y-4 p-4 md:p-8 pt-6 bg-[#131619] min-h-screen">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {authorities.map((authority, index) => (
              <Card key={index} className="overflow-hidden bg-[#1a1d21] border-[#2a2d31]">
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg text-white">{authority.name}</CardTitle>
                    <Badge variant={authority.status === 'Active' ? 'default' : 'secondary'} className="bg-[#2a2d31] text-white border-[#3a3d41]">
                      {authority.status}
                    </Badge>
                  </div>
                  <CardDescription className="text-gray-400">{authority.description}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex justify-center">
                    <div className="relative w-32 h-32 rounded-lg overflow-hidden">
                      <Image
                        src={authority.image || "/placeholder.svg"}
                        alt={authority.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                  </div>
                  
                  {/* {authority.vehicleImage && (
                    <div className="flex justify-center">
                      <div className="relative w-full h-24 rounded-lg overflow-hidden">
                        <Image
                          src={authority.vehicleImage || "/placeholder.svg"}
                          alt={`${authority.name} vehicle`}
                          fill
                          className="object-cover"
                        />
                      </div>
                    </div>
                  )} */}
                  
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm text-gray-400">
                      <Phone className="h-4 w-4 text-gray-400" />
                      <span>{authority.phone}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-400">
                      <Mail className="h-4 w-4 text-gray-400" />
                      <span className="truncate">{authority.email}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-400">
                      <MapPin className="h-4 w-4 text-gray-400" />
                      <span>Karachi, Sindh</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}
