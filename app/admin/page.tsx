'use client'

import { useAuth } from '@/lib/auth-context'
import { useRouter } from 'next/navigation'
import { Navbar } from '@/components/navbar'
import { mockAchievements, mockStudents } from '@/lib/mock-data'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { BarChart, Users, CheckCircle, Clock, AlertCircle } from 'lucide-react'

export default function AdminDashboard() {
  const { user } = useAuth()
  const router = useRouter()

  // Redirect non-admins
  if (user && user.role !== 'admin') {
    router.push('/dashboard')
    return null
  }

  const stats = {
    totalAchievements: mockAchievements.length,
    approved: mockAchievements.filter((a) => a.status === 'approved').length,
    pending: mockAchievements.filter((a) => a.status === 'pending').length,
    rejected: mockAchievements.filter((a) => a.status === 'rejected').length,
    totalStudents: mockStudents.length,
  }

  const recentPending = mockAchievements
    .filter((a) => a.status === 'pending')
    .slice(0, 5)

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="max-w-6xl mx-auto p-6">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
          <p className="text-gray-600 mt-2">Overview and management of all achievements</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
          <Card className="p-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Achievements</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">{stats.totalAchievements}</p>
              </div>
              <BarChart className="w-8 h-8 text-blue-600" />
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Approved</p>
                <p className="text-3xl font-bold text-green-600 mt-2">{stats.approved}</p>
              </div>
              <CheckCircle className="w-8 h-8 text-green-600" />
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Pending</p>
                <p className="text-3xl font-bold text-yellow-600 mt-2">{stats.pending}</p>
              </div>
              <Clock className="w-8 h-8 text-yellow-600" />
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Rejected</p>
                <p className="text-3xl font-bold text-red-600 mt-2">{stats.rejected}</p>
              </div>
              <AlertCircle className="w-8 h-8 text-red-600" />
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Students</p>
                <p className="text-3xl font-bold text-indigo-600 mt-2">{stats.totalStudents}</p>
              </div>
              <Users className="w-8 h-8 text-indigo-600" />
            </div>
          </Card>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <Card className="p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h2>
            <div className="space-y-3">
              <Link href="/admin/approvals">
                <Button className="w-full justify-start bg-blue-600 hover:bg-blue-700">
                  Review Pending Approvals ({stats.pending})
                </Button>
              </Link>
              <Link href="/admin/students">
                <Button variant="outline" className="w-full justify-start">
                  View All Students
                </Button>
              </Link>
            </div>
          </Card>

          <Card className="p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Statistics</h2>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Approval Rate</span>
                <span className="font-semibold text-green-600">
                  {stats.totalAchievements > 0
                    ? Math.round(
                        ((stats.approved / stats.totalAchievements) * 100)
                      )
                    : 0}
                  %
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Avg per Student</span>
                <span className="font-semibold">
                  {stats.totalStudents > 0
                    ? (stats.totalAchievements / stats.totalStudents).toFixed(1)
                    : 0}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Pending Review</span>
                <span className="font-semibold text-yellow-600">{stats.pending}</span>
              </div>
            </div>
          </Card>
        </div>

        {/* Recent Pending */}
        <Card className="p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">
            Recent Pending Achievements
          </h2>
          {recentPending.length === 0 ? (
            <p className="text-gray-600">No pending achievements</p>
          ) : (
            <div className="space-y-3">
              {recentPending.map((achievement) => (
                <div
                  key={achievement.id}
                  className="flex items-start justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                >
                  <div>
                    <p className="font-medium text-gray-900">{achievement.title}</p>
                    <p className="text-sm text-gray-600">
                      by {achievement.studentName}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-gray-500">
                      {new Date(achievement.submittedDate).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              ))}
              <Link href="/admin/approvals" className="block pt-2">
                <Button variant="outline" className="w-full">
                  View All Pending
                </Button>
              </Link>
            </div>
          )}
        </Card>
      </div>
    </div>
  )
}
