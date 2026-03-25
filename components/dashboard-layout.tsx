"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { Heart, Menu, Home, Package, Truck, Users, Settings, LogOut, Bell, TrendingUp } from "lucide-react"
import { createBrowserClient } from "@/lib/database"
import type { User } from "@/lib/types"

interface DashboardLayoutProps {
  children: React.ReactNode
}

export function DashboardLayout({ children }: DashboardLayoutProps) {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)
  const router = useRouter()
  const supabase = createBrowserClient()

  useEffect(() => {
    const getUser = async () => {
      const {
        data: { user: authUser },
      } = await supabase.auth.getUser()
      if (authUser) {
        // In a real app, you'd fetch the full user profile from your users table
        setUser({
          id: authUser.id,
          email: authUser.email!,
          role: (authUser.user_metadata?.role || "hospital") as "hospital" | "admin" | "rider",
          name: authUser.user_metadata?.name || authUser.email!,
          phone: authUser.user_metadata?.phone,
          is_active: true,
          created_at: authUser.created_at,
        })
      }
      setLoading(false)
    }

    getUser()
  }, [supabase])

  const handleLogout = async () => {
    await supabase.auth.signOut()
    router.push("/login")
  }

  const navigation = [
    { name: "Dashboard", href: "/dashboard", icon: Home },
    { name: "Blood Stock", href: "/dashboard/stock", icon: Package },
    { name: "Deliveries", href: "/dashboard/deliveries", icon: Truck },
    { name: "Requests", href: "/dashboard/requests", icon: Bell },
  ]

  if (user?.role === "admin") {
    navigation.push({ name: "Riders", href: "/dashboard/riders", icon: Users })
    navigation.push({ name: "Analytics", href: "/dashboard/analytics", icon: TrendingUp })
    navigation.push({ name: "Users", href: "/dashboard/users", icon: Users })
  }

  navigation.push({ name: "Settings", href: "/dashboard/settings", icon: Settings })

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Mobile Header */}
      <header className="lg:hidden border-b bg-card px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Heart className="h-6 w-6 text-primary" />
            <span className="font-semibold">BDMS</span>
          </div>
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-64">
              <div className="flex items-center gap-2 mb-6">
                <Heart className="h-6 w-6 text-primary" />
                <span className="font-semibold">BDMS</span>
              </div>
              <nav className="space-y-2">
                {navigation.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm hover:bg-accent transition-colors"
                  >
                    <item.icon className="h-4 w-4" />
                    {item.name}
                  </Link>
                ))}
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm hover:bg-accent transition-colors w-full text-left"
                >
                  <LogOut className="h-4 w-4" />
                  Sign Out
                </button>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </header>

      <div className="lg:flex">
        {/* Desktop Sidebar */}
        <aside className="hidden lg:block w-64 border-r bg-card min-h-screen">
          <div className="p-6">
            <div className="flex items-center gap-2 mb-8">
              <Heart className="h-8 w-8 text-primary" />
              <h1 className="text-xl font-bold">BDMS</h1>
            </div>

            <div className="mb-6 p-3 bg-muted rounded-lg">
              <p className="font-medium text-sm">{user?.name}</p>
              <p className="text-xs text-muted-foreground capitalize">{user?.role}</p>
            </div>

            <nav className="space-y-2">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm hover:bg-accent transition-colors"
                >
                  <item.icon className="h-4 w-4" />
                  {item.name}
                </Link>
              ))}
            </nav>

            <div className="mt-auto pt-6">
              <Button variant="ghost" onClick={handleLogout} className="w-full justify-start gap-3">
                <LogOut className="h-4 w-4" />
                Sign Out
              </Button>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-6">{children}</main>
      </div>
    </div>
  )
}
