'use client'

import { useSession, signOut } from 'next-auth/react'
import Link from 'next/link'
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Badge } from "@/components/ui/badge"
import { 
  Mic, 
  BarChart3, 
  Users, 
  Settings, 
  LogOut, 
  User,
  Activity,
  FileText,
  CreditCard,
  Bell
} from "lucide-react"

export function Navigation() {
  const { data: session, status } = useSession()

  const handleSignOut = () => {
    signOut({ callbackUrl: '/' })
  }

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map(word => word.charAt(0))
      .join('')
      .toUpperCase()
      .slice(0, 2)
  }

  if (status === 'loading') {
    return (
      <nav className="bg-white dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center space-x-2">
              <Mic className="h-6 w-6 text-primary" />
              <span className="text-xl font-bold">JobCall AI</span>
            </Link>
            <div className="w-32 h-8 bg-slate-200 dark:bg-slate-700 rounded animate-pulse"></div>
          </div>
        </div>
      </nav>
    )
  }

  if (!session) {
    return (
      <nav className="bg-white dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center space-x-2">
              <Mic className="h-6 w-6 text-primary" />
              <span className="text-xl font-bold">JobCall AI</span>
            </Link>
            <div className="flex items-center space-x-4">
              <Link href="/auth/signin">
                <Button variant="ghost">Sign In</Button>
              </Link>
              <Link href="/auth/signup">
                <Button>Get Started</Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>
    )
  }

  return (
    <nav className="bg-white dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center space-x-2">
            <Mic className="h-6 w-6 text-primary" />
            <span className="text-xl font-bold">JobCall AI</span>
          </Link>

          <div className="hidden md:flex items-center space-x-6">
            <Link href="/dashboard" className="flex items-center space-x-2 text-slate-600 dark:text-slate-300 hover:text-primary transition-colors">
              <BarChart3 className="w-4 h-4" />
              <span>Dashboard</span>
            </Link>
            <Link href="/interview" className="flex items-center space-x-2 text-slate-600 dark:text-slate-300 hover:text-primary transition-colors">
              <Mic className="w-4 h-4" />
              <span>Practice</span>
            </Link>
            <Link href="/monitoring" className="flex items-center space-x-2 text-slate-600 dark:text-slate-300 hover:text-primary transition-colors">
              <Activity className="w-4 h-4" />
              <span>Monitoring</span>
            </Link>
            {session.user.role === 'COMPANY_ADMIN' || session.user.role === 'HR_MANAGER' ? (
              <Link href="/candidates" className="flex items-center space-x-2 text-slate-600 dark:text-slate-300 hover:text-primary transition-colors">
                <Users className="w-4 h-4" />
                <span>Candidates</span>
              </Link>
            ) : null}
            <Link href="/reports" className="flex items-center space-x-2 text-slate-600 dark:text-slate-300 hover:text-primary transition-colors">
              <FileText className="w-4 h-4" />
              <span>Reports</span>
            </Link>
          </div>

          <div className="flex items-center space-x-4">
            {/* Subscription Status */}
            {session.user.subscription && (
              <Badge variant="outline" className="hidden sm:flex">
                {session.user.subscription.status === 'TRIAL' ? 'Trial' : session.user.subscription.planId}
              </Badge>
            )}

            {/* Notifications */}
            <Button variant="ghost" size="sm">
              <Bell className="w-4 h-4" />
            </Button>

            {/* User Menu */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="relative h-8 w-8 rounded-full">
                  <Avatar className="h-8 w-8">
                    <AvatarImage src={session.user.avatar || ''} alt={session.user.name || ''} />
                    <AvatarFallback>
                      {session.user.name ? getInitials(session.user.name) : 'U'}
                    </AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56" align="end" forceMount>
                <DropdownMenuLabel className="font-normal">
                  <div className="flex flex-col space-y-1">
                    <p className="text-sm font-medium leading-none">
                      {session.user.name}
                    </p>
                    <p className="text-xs leading-none text-muted-foreground">
                      {session.user.email}
                    </p>
                    <Badge variant="secondary" className="w-fit mt-1">
                      {session.user.role}
                    </Badge>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  <Link href="/profile">
                    <User className="mr-2 h-4 w-4" />
                    <span>Profile</span>
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/subscription">
                    <CreditCard className="mr-2 h-4 w-4" />
                    <span>Subscription</span>
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/settings">
                    <Settings className="mr-2 h-4 w-4" />
                    <span>Settings</span>
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={handleSignOut}>
                  <LogOut className="mr-2 h-4 w-4" />
                  <span>Log out</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </div>
    </nav>
  )
}