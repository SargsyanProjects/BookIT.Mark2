"use client"

import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { useEffect, useState, useCallback } from "react"
import { Menu, X } from "lucide-react"
import LanguageSwitcher from "@/components/layout/LanguageSwitcher"
import { useLanguage } from "@/lib/language-context"

interface User {
  id: string
  email: string
  firstName: string
  lastName: string
  role: string
}

export default function Navbar() {
  const pathname = usePathname()
  const router = useRouter()
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const { t } = useLanguage()

  const checkAuth = useCallback(async () => {
    try {
      const response = await fetch("/api/auth/me")
      if (response.ok) {
        const userData = await response.json()
        setUser(userData)
      } else {
        setUser(null)
      }
    } catch (error) {
      setUser(null)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    checkAuth()
  }, [pathname, checkAuth])

  const handleLogout = async () => {
    try {
      await fetch("/api/auth/logout", { method: "POST" })
      setUser(null)
      router.push("/")
      router.refresh()
    } catch (error) {
      console.error("Logout failed:", error)
    }
  }

  const navLinks = [
    { href: "/", label: t("home") },
    { href: "/about", label: t("about") },
    { href: "/tours", label: t("tours") },
    { href: "/transfers", label: t("transfers") },
    { href: "/contact", label: t("contact") },
  ]

  const getDashboardPath = () => {
    if (!user) return "/dashboard"
    if (user.role === "ADMIN") return "/admin"
    if (user.role === "DRIVER") return "/driver"
    return "/dashboard"
  }

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <span className="text-xl md:text-2xl font-bold text-primary">BOOKIT</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm font-medium transition-colors hover:text-primary ${
                  pathname === link.href
                    ? "text-primary"
                    : "text-muted-foreground"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Desktop Auth & Language Switcher */}
          <div className="hidden md:flex items-center space-x-4">
            <LanguageSwitcher />
            {loading ? (
              <div className="w-20 h-8"></div>
            ) : user ? (
              <>
                <Link href={getDashboardPath()}>
                  <Button variant="ghost" size="sm">
                    <span className="hidden lg:inline">{user.firstName} {user.lastName}</span>
                    <span className="lg:hidden">{t("dashboard")}</span>
                  </Button>
                </Link>
                <Button variant="outline" size="sm" onClick={handleLogout}>
                  {t("logout")}
                </Button>
              </>
            ) : (
              <>
                <Link href="/login">
                  <Button variant="ghost" size="sm">
                    {t("login")}
                  </Button>
                </Link>
                <Link href="/register">
                  <Button size="sm">{t("signUp")}</Button>
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center space-x-2">
            <div className="hidden sm:block">
              <LanguageSwitcher />
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2"
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t py-4 space-y-4">
            {/* Mobile Navigation Links */}
            <div className="flex flex-col space-y-2">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`px-4 py-2 text-sm font-medium transition-colors hover:text-primary ${
                    pathname === link.href
                      ? "text-primary"
                      : "text-muted-foreground"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </div>

            {/* Mobile Language Switcher (if not shown above) */}
            <div className="sm:hidden px-4">
              <LanguageSwitcher />
            </div>

            {/* Mobile Auth */}
            <div className="px-4 pt-4 border-t space-y-2">
              {loading ? (
                <div className="h-8"></div>
              ) : user ? (
                <>
                  <Link href={getDashboardPath()} className="block w-full" onClick={() => setMobileMenuOpen(false)}>
                    <Button variant="ghost" size="sm" className="w-full justify-start">
                      {user.firstName} {user.lastName}
                    </Button>
                  </Link>
                  <Button variant="outline" size="sm" className="w-full" onClick={() => {
                    handleLogout()
                    setMobileMenuOpen(false)
                  }}>
                    {t("logout")}
                  </Button>
                </>
              ) : (
                <>
                  <Link href="/login" className="block w-full" onClick={() => setMobileMenuOpen(false)}>
                    <Button variant="ghost" size="sm" className="w-full">
                      {t("login")}
                    </Button>
                  </Link>
                  <Link href="/register" className="block w-full" onClick={() => setMobileMenuOpen(false)}>
                    <Button size="sm" className="w-full">{t("signUp")}</Button>
                  </Link>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}



