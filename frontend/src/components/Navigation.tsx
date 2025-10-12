"use client"

import React from 'react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { useAuth } from '@/contexts/AuthContext'
import { 
  Home, 
  BarChart3, 
  TrendingUp,
  User,
  LogOut
} from 'lucide-react'

export function Navigation() {
  const pathname = usePathname()
  const router = useRouter()
  const { user, logout } = useAuth()

  const navItems = [
    {
      href: '/',
      label: 'Dashboard',
      icon: Home,
      description: 'Overview and quick stats'
    },
    {
      href: '/trades',
      label: 'Trades',
      icon: BarChart3,
      description: 'Manage and view trades'
    },
    {
      href: '/analytics',
      label: 'Analytics',
      icon: TrendingUp,
      description: 'Charts and performance'
    },
    {
      href: '/profile',
      label: 'Profile',
      icon: User,
      description: 'Account settings and preferences'
    }
  ]

  return (
    <nav className="bg-card border-b">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <TrendingUp className="h-5 w-5 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-xl font-bold">Trading Journal</h1>
              <p className="text-xs text-muted-foreground">Professional Futures Trading</p>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="flex items-center gap-1">
            {navItems.map((item) => {
              const Icon = item.icon
              const isActive = pathname === item.href
              
              return (
                <Link key={item.href} href={item.href}>
                  <Button
                    variant={isActive ? 'default' : 'ghost'}
                    className="flex items-center gap-2"
                    title={item.description}
                  >
                    <Icon className="h-4 w-4" />
                    {item.label}
                  </Button>
                </Link>
              )
            })}
          </div>

          {/* User Info and Logout */}
          <div className="flex items-center gap-3">
            {user && (
              <div className="flex items-center gap-2">
                <div className="text-sm text-muted-foreground">
                  Welcome, {user.username}
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    logout()
                    router.push('/login')
                  }}
                  className="text-muted-foreground hover:text-foreground"
                >
                  <LogOut className="h-4 w-4" />
                </Button>
              </div>
            )}
            <Badge variant="outline" className="text-green-600">
              <div className="w-2 h-2 bg-green-600 rounded-full mr-2" />
              Connected
            </Badge>
          </div>
        </div>
      </div>
    </nav>
  )
}
