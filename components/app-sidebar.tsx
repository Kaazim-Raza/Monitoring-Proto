'use client'

import { useRouter, usePathname } from 'next/navigation'
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
} from '@/components/ui/sidebar'
import { Button } from '@/components/ui/button'
import { LayoutDashboard, Users, TrendingUp, MapPin, Activity, LogOut, Building } from 'lucide-react'

const menuItems = [
  {
    title: 'Dashboard',
    url: '/dashboard',
    icon: LayoutDashboard,
  },
  {
    title: 'Concern Authorities',
    url: '/dashboard/concern-authorities',
    icon: Users,
  },
  {
    title: 'Real-time Charts',
    url: '/dashboard/realtime-charts',
    icon: TrendingUp,
  },
  {
    title: 'Location',
    url: '/dashboard/location',
    icon: MapPin,
  },
  {
    title: 'Sensors Status',
    url: '/dashboard/sensors',
    icon: Activity,
  },
]

export function AppSidebar() {
  const router = useRouter()
  const pathname = usePathname()

  const handleLogout = () => {
    localStorage.removeItem('isAuthenticated')
    router.push('/')
  }

  return (
    <Sidebar className="bg-[#1a1d21] border-[#2a2d31]">
      <SidebarHeader className="border-b border-[#2a2d31]">
        <div className="flex items-center gap-2 px-2 py-2">
          <Building className="h-6 w-6 text-white" />
          <div className="flex flex-col">
            <span className="font-semibold text-sm text-white">Bandix</span>
            <span className="text-xs text-gray-400">v1.0.0</span>
          </div>
        </div>
      </SidebarHeader>
      
      <SidebarContent className="bg-[#1a1d21]">
        <SidebarGroup>
          <SidebarGroupLabel className="text-gray-400">Navigation</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {menuItems.map((item) => {
                const isActive = pathname === item.url
                return (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton 
                      asChild 
                      isActive={isActive}
                      className={`
                        text-gray-300 hover:text-white hover:bg-[#2a2d31]
                        ${isActive ? 'bg-[#3a3d41] text-white hover:bg-[#3a3d41] hover:text-white' : ''}
                      `}
                    >
                      <a href={item.url}>
                        <item.icon />
                        <span>{item.title}</span>
                      </a>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                )
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      
      <SidebarFooter className="border-t border-[#2a2d31] bg-[#1a1d21]">
        <SidebarMenu>
          <SidebarMenuItem>
            <Button
              variant="ghost"
              className="w-full justify-start text-gray-300 hover:bg-[#2a2d31] hover:text-white"
              onClick={handleLogout}
            >
              <LogOut className="h-4 w-4 mr-2" />
              Logout
            </Button>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  )
}
