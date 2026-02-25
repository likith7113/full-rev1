'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/lib/auth-context'
import { Button } from '@/components/ui/button'
import { LogOut, Menu } from 'lucide-react'
import { useState } from 'react'

export function Navbar() {
  const { user, logout } = useAuth()
  const router = useRouter()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const handleLogout = () => {
    logout()
    router.push('/')
  }

  if (!user) return null

  return (
    <nav className="border-b bg-white sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link href={user.role === 'admin' ? '/admin' : '/dashboard'} className="font-bold text-xl text-blue-600">
              Achievements
            </Link>
          </div>

          <div className="hidden md:flex md:items-center md:gap-8">
            {user.role === 'student' && (
              <>
                <Link href="/dashboard" className="text-gray-700 hover:text-blue-600 font-medium">
                  Dashboard
                </Link>
                <Link href="/achievements" className="text-gray-700 hover:text-blue-600 font-medium">
                  Achievements
                </Link>
                <Link href="/profile" className="text-gray-700 hover:text-blue-600 font-medium">
                  Profile
                </Link>
              </>
            )}
            {user.role === 'admin' && (
              <>
                <Link href="/admin" className="text-gray-700 hover:text-blue-600 font-medium">
                  Dashboard
                </Link>
                <Link href="/admin/students" className="text-gray-700 hover:text-blue-600 font-medium">
                  Students
                </Link>
                <Link href="/admin/approvals" className="text-gray-700 hover:text-blue-600 font-medium">
                  Approvals
                </Link>
              </>
            )}
            <div className="flex items-center gap-4">
              <span className="text-sm text-gray-600">{user.name}</span>
              <Button
                variant="ghost"
                size="sm"
                onClick={handleLogout}
                className="flex items-center gap-2"
              >
                <LogOut className="w-4 h-4" />
                Logout
              </Button>
            </div>
          </div>

          <div className="md:hidden flex items-center">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              <Menu className="w-6 h-6" />
            </Button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden pb-4 space-y-2">
            {user.role === 'student' && (
              <>
                <Link
                  href="/dashboard"
                  className="block px-3 py-2 text-gray-700 hover:bg-gray-100 rounded"
                >
                  Dashboard
                </Link>
                <Link
                  href="/achievements"
                  className="block px-3 py-2 text-gray-700 hover:bg-gray-100 rounded"
                >
                  Achievements
                </Link>
                <Link
                  href="/profile"
                  className="block px-3 py-2 text-gray-700 hover:bg-gray-100 rounded"
                >
                  Profile
                </Link>
              </>
            )}
            {user.role === 'admin' && (
              <>
                <Link
                  href="/admin"
                  className="block px-3 py-2 text-gray-700 hover:bg-gray-100 rounded"
                >
                  Dashboard
                </Link>
                <Link
                  href="/admin/students"
                  className="block px-3 py-2 text-gray-700 hover:bg-gray-100 rounded"
                >
                  Students
                </Link>
                <Link
                  href="/admin/approvals"
                  className="block px-3 py-2 text-gray-700 hover:bg-gray-100 rounded"
                >
                  Approvals
                </Link>
              </>
            )}
            <button
              onClick={handleLogout}
              className="w-full text-left px-3 py-2 text-gray-700 hover:bg-gray-100 rounded flex items-center gap-2"
            >
              <LogOut className="w-4 h-4" />
              Logout
            </button>
          </div>
        )}
      </div>
    </nav>
  )
}
