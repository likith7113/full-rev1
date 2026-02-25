'use client'

import { useState } from 'react'
import { useAuth } from '@/lib/auth-context'
import { useRouter } from 'next/navigation'
import { Navbar } from '@/components/navbar'
import { mockAchievements } from '@/lib/mock-data'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { AchievementCard } from '@/components/achievement-card'
import Link from 'next/link'
import { PlusCircle } from 'lucide-react'

export default function AchievementsPage() {
  const { user } = useAuth()
  const router = useRouter()
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)
  const [selectedStatus, setSelectedStatus] = useState<string | null>(null)

  // Redirect non-students
  if (user && user.role !== 'student') {
    router.push('/admin')
    return null
  }

  const categories = ['Sports', 'Academics', 'Arts', 'Leadership', 'Community Service', 'Technology']
  const statuses = ['pending', 'approved', 'rejected']

  let achievements = mockAchievements.filter((a) => a.studentId === user?.id)

  if (selectedCategory) {
    achievements = achievements.filter((a) => a.category === selectedCategory)
  }
  if (selectedStatus) {
    achievements = achievements.filter((a) => a.status === selectedStatus)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="max-w-6xl mx-auto p-6">
        <div className="mb-8 flex justify-between items-start">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">My Achievements</h1>
            <p className="text-gray-600 mt-2">View and manage all your achievements</p>
          </div>
          <Link href="/achievements/new">
            <Button className="bg-blue-600 hover:bg-blue-700 text-white flex items-center gap-2">
              <PlusCircle className="w-4 h-4" />
              Add New
            </Button>
          </Link>
        </div>

        {/* Filters */}
        <Card className="p-6 mb-6">
          <h3 className="font-semibold text-gray-900 mb-4">Filter by Category</h3>
          <div className="flex flex-wrap gap-2 mb-6">
            <Badge
              variant={selectedCategory === null ? 'default' : 'outline'}
              className="cursor-pointer"
              onClick={() => setSelectedCategory(null)}
            >
              All Categories
            </Badge>
            {categories.map((cat) => (
              <Badge
                key={cat}
                variant={selectedCategory === cat ? 'default' : 'outline'}
                className="cursor-pointer"
                onClick={() => setSelectedCategory(cat)}
              >
                {cat}
              </Badge>
            ))}
          </div>

          <h3 className="font-semibold text-gray-900 mb-4">Filter by Status</h3>
          <div className="flex flex-wrap gap-2">
            <Badge
              variant={selectedStatus === null ? 'default' : 'outline'}
              className="cursor-pointer"
              onClick={() => setSelectedStatus(null)}
            >
              All Status
            </Badge>
            {statuses.map((status) => (
              <Badge
                key={status}
                variant={selectedStatus === status ? 'default' : 'outline'}
                className={
                  status === 'approved'
                    ? 'bg-green-100 text-green-800 cursor-pointer'
                    : status === 'pending'
                    ? 'bg-yellow-100 text-yellow-800 cursor-pointer'
                    : 'bg-red-100 text-red-800 cursor-pointer'
                }
                onClick={() => setSelectedStatus(status)}
              >
                {status.charAt(0).toUpperCase() + status.slice(1)}
              </Badge>
            ))}
          </div>
        </Card>

        {/* Achievements List */}
        <div>
          <p className="text-sm text-gray-600 mb-4">
            {achievements.length} achievement{achievements.length !== 1 ? 's' : ''} found
          </p>
          {achievements.length === 0 ? (
            <Card className="p-12 text-center">
              <p className="text-gray-600 font-medium mb-4">No achievements match your filters</p>
              <Link href="/achievements/new">
                <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                  Add Achievement
                </Button>
              </Link>
            </Card>
          ) : (
            <div className="grid gap-4">
              {achievements.map((achievement) => (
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
