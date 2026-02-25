'use client'

import { useAuth } from '@/lib/auth-context'
import { useRouter } from 'next/navigation'
import { Navbar } from '@/components/navbar'
import { mockAchievements } from '@/lib/mock-data'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { AchievementCard } from '@/components/achievement-card'
import Link from 'next/link'
import { PlusCircle, CheckCircle, Clock, XCircle } from 'lucide-react'

export default function DashboardPage() {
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

      <div className="max-w-6xl mx-auto p-6">
        <div className="mb-8 flex justify-between items-start">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              Welcome, {user?.name}
            </h1>
            <p className="text-gray-600 mt-2">Track and manage your achievements</p>
          </div>
          <Link href="/achievements/new">
            <Button className="bg-blue-600 hover:bg-blue-700 text-white flex items-center gap-2">
              <PlusCircle className="w-4 h-4" />
              Add Achievement
            </Button>
          </Link>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <Card className="p-6">
            <div>
              <p className="text-sm font-medium text-gray-600">Total</p>
              <p className="text-3xl font-bold text-blue-600 mt-2">{stats.total}</p>
            </div>
          </Card>
          <Card className="p-6">
            <div>
              <p className="text-sm font-medium text-gray-600">Approved</p>
              <p className="text-3xl font-bold text-green-600 mt-2">{stats.approved}</p>
            </div>
          </Card>
          <Card className="p-6">
            <div>
              <p className="text-sm font-medium text-gray-600">Pending</p>
              <p className="text-3xl font-bold text-yellow-600 mt-2">{stats.pending}</p>
            </div>
          </Card>
          <Card className="p-6">
            <div>
              <p className="text-sm font-medium text-gray-600">Rejected</p>
              <p className="text-3xl font-bold text-red-600 mt-2">{stats.rejected}</p>
            </div>
          </Card>
        </div>

        {/* Category Breakdown */}
        <Card className="p-6 mb-8">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">
            Achievements by Category
          </h2>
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
        </Card>

        {/* Recent Achievements */}
        <div>
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Your Achievements</h2>
          {userAchievements.length === 0 ? (
            <Card className="p-12 text-center">
              <p className="text-gray-600 font-medium mb-4">No achievements yet</p>
              <Link href="/achievements/new">
                <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                  Add Your First Achievement
                </Button>
              </Link>
            </Card>
          ) : (
            <div className="grid gap-4">
              {userAchievements.map((achievement) => (
                <Link key={achievement.id} href={`/achievements/${achievement.id}`}>
                  <AchievementCard achievement={achievement} />
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
