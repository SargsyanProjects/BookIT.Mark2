"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { cn } from "@/lib/utils"
import {
  LayoutDashboard,
  ShoppingBag,
  MapPin,
  Car,
  Users,
  UserCircle,
  Image as ImageIcon,
  Menu,
  X,
} from "lucide-react"
import LoadingSpinner from "@/components/ui/loading-spinner"

const navItems = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/orders", label: "Orders", icon: ShoppingBag },
  { href: "/admin/tours", label: "Tours", icon: MapPin },
  { href: "/admin/transfers", label: "Transfers", icon: Car },
  { href: "/admin/users", label: "Users", icon: Users },
  { href: "/admin/drivers", label: "Drivers", icon: UserCircle },
  { href: "/admin/banners", label: "Banners", icon: ImageIcon },
]

export default function AdminNav() {
  const pathname = usePathname()
  const router = useRouter()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [loadingLink, setLoadingLink] = useState<string | null>(null)

  const handleLinkClick = (href: string) => {
    if (href !== pathname) {
      setLoadingLink(href)
      router.push(href)
      setMobileMenuOpen(false)
      // Reset loading after navigation
      setTimeout(() => setLoadingLink(null), 500)
    }
  }

  return (
    <>
      {/* Mobile menu button */}
      <button
        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        className="md:hidden fixed top-4 left-4 z-50 p-2 bg-background border rounded-lg"
        aria-label="Toggle menu"
      >
        {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
      </button>

      {/* Navigation */}
      <nav
        className={cn(
          "fixed md:static inset-y-0 left-0 z-40 w-64 border-r bg-background p-4 transform transition-transform duration-300 ease-in-out",
          mobileMenuOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
        )}
      >
        <div className="mb-8">
          <Link
            href="/admin"
            onClick={() => handleLinkClick("/admin")}
            className="text-xl sm:text-2xl font-bold text-primary"
          >
            BOOKIT Admin
          </Link>
        </div>
        <ul className="space-y-2">
          {navItems.map((item) => {
            const Icon = item.icon
            const isActive = pathname === item.href
            const isLoading = loadingLink === item.href
            return (
              <li key={item.href}>
                <button
                  onClick={() => handleLinkClick(item.href)}
                  className={cn(
                    "w-full flex items-center gap-3 px-4 py-2 rounded-lg transition-colors",
                    isActive
                      ? "bg-primary text-primary-foreground"
                      : "hover:bg-muted"
                  )}
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <LoadingSpinner size="sm" />
                  ) : (
                    <Icon className="w-5 h-5" />
                  )}
                  <span>{item.label}</span>
                </button>
              </li>
            )
          })}
        </ul>
      </nav>

      {/* Overlay for mobile */}
      {mobileMenuOpen && (
        <div
          className="md:hidden fixed inset-0 bg-black/50 z-30"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}
    </>
  )
}



