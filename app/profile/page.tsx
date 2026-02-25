'use client'

import { useAuth } from '@/lib/auth-context'
import { useRouter } from 'next/navigation'
import { Navbar } from '@/components/navbar'
import { mockAchievements } from '@/lib/mock-data'
import { Card } from '@/components/ui/card'

export default function ProfilePage() {
  const { user } = useAuth()
  const router = useRouter()

  // Redirect non-students
  if (user && user.role !== 'student') {
    router.push('/admin')
    return null
  }

  const userAchievements = mockAchievements.filter((a) => a.studentId === user?.id)
  const stats = {
    total: userAchievements.length,
    approved: userAchievements.filter((a) => a.status === 'approved').length,
    pending: userAchievements.filter((a) => a.status === 'pending').length,
    rejected: userAchievements.filter((a) => a.status === 'rejected').length,
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="max-w-2xl mx-auto p-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">My Profile</h1>

        <Card className="p-8 space-y-6">
          {/* Personal Info */}
          <div>
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Personal Information</h2>
            <div className="space-y-4">
              <div>
                <p className="text-sm font-medium text-gray-600">Name</p>
                <p className="text-gray-900 font-medium mt-1">{user?.name}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-600">Email</p>
                <p className="text-gray-900 font-medium mt-1">{user?.email}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-600">Role</p>
                <p className="text-gray-900 font-medium mt-1 capitalize">{user?.role}</p>
              </div>
            </div>
          </div>

          <div className="border-t pt-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Achievement Statistics</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-blue-50 p-4 rounded-lg text-center">
                <p className="text-sm font-medium text-gray-600">Total</p>
                <p className="text-2xl font-bold text-blue-600 mt-2">{stats.total}</p>
              </div>
              <div className="bg-green-50 p-4 rounded-lg text-center">
                <p className="text-sm font-medium text-gray-600">Approved</p>
                <p className="text-2xl font-bold text-green-600 mt-2">{stats.approved}</p>
              </div>
              <div className="bg-yellow-50 p-4 rounded-lg text-center">
                <p className="text-sm font-medium text-gray-600">Pending</p>
                <p className="text-2xl font-bold text-yellow-600 mt-2">{stats.pending}</p>
              </div>
              <div className="bg-red-50 p-4 rounded-lg text-center">
                <p className="text-sm font-medium text-gray-600">Rejected</p>
                <p className="text-2xl font-bold text-red-600 mt-2">{stats.rejected}</p>
              </div>
            </div>
          </div>

          <div className="border-t pt-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Category Breakdown</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {['Sports', 'Academics', 'Arts', 'Leadership', 'Community Service', 'Technology'].map(
                (category) => {
                  const count = userAchievements.filter(
                    (a) => a.category === category
                  ).length
                  return (
                    <div key={category} className="bg-gray-50 p-4 rounded-lg">
                      <p className="text-sm font-medium text-gray-600">{category}</p>
                      <p className="text-2xl font-bold text-gray-900 mt-2">{count}</p>
                    </div>
                  )
                }
              )}
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}
