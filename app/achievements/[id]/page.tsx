'use client'

import { useAuth } from '@/lib/auth-context'
import { useRouter } from 'next/navigation'
import { Navbar } from '@/components/navbar'
import { mockAchievements } from '@/lib/mock-data'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import Link from 'next/link'
import { ArrowLeft, Edit, Trash2 } from 'lucide-react'

interface PageProps {
  params: Promise<{ id: string }>
}

export default async function AchievementDetailPage({ params }: PageProps) {
  const { id } = await params
  const achievement = mockAchievements.find((a) => a.id === id)

  if (!achievement) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="max-w-2xl mx-auto p-6">
          <Card className="p-8 text-center">
            <p className="text-gray-600 font-medium">Achievement not found</p>
            <Link href="/achievements">
              <Button variant="outline" className="mt-4">
                Back to Achievements
              </Button>
            </Link>
          </Card>
        </div>
      </div>
    )
  }

  const categoryColors: Record<string, string> = {
    Sports: 'bg-orange-100 text-orange-800',
    Academics: 'bg-blue-100 text-blue-800',
    Arts: 'bg-purple-100 text-purple-800',
    Leadership: 'bg-indigo-100 text-indigo-800',
    'Community Service': 'bg-green-100 text-green-800',
    Technology: 'bg-cyan-100 text-cyan-800',
  }

  const statusColors = {
    pending: 'bg-yellow-100 text-yellow-800',
    approved: 'bg-green-100 text-green-800',
    rejected: 'bg-red-100 text-red-800',
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="max-w-2xl mx-auto p-6">
        <Link href="/achievements">
          <Button variant="ghost" className="mb-6 flex items-center gap-2">
            <ArrowLeft className="w-4 h-4" />
            Back to Achievements
          </Button>
        </Link>

        <Card className="p-8 space-y-6">
          <div className="flex justify-between items-start gap-4">
            <h1 className="text-3xl font-bold text-gray-900">{achievement.title}</h1>
            <Badge className={statusColors[achievement.status]}>
              {achievement.status.charAt(0).toUpperCase() + achievement.status.slice(1)}
            </Badge>
          </div>

          <p className="text-gray-700 text-lg">{achievement.description}</p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 py-6 border-y">
            <div>
              <p className="text-sm font-medium text-gray-600">Category</p>
              <Badge className={categoryColors[achievement.category]} style={{ marginTop: '8px' }}>
                {achievement.category}
              </Badge>
            </div>
            <div>
              <p className="text-sm font-medium text-gray-600">Achievement Date</p>
              <p className="text-gray-900 font-medium mt-2">
                {new Date(achievement.date).toLocaleDateString('en-US', {
                  weekday: 'long',
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })}
              </p>
            </div>
            <div>
              <p className="text-sm font-medium text-gray-600">Submitted Date</p>
              <p className="text-gray-900 font-medium mt-2">
                {new Date(achievement.submittedDate).toLocaleDateString('en-US', {
                  weekday: 'long',
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })}
              </p>
            </div>
            <div>
              <p className="text-sm font-medium text-gray-600">Status</p>
              <p className="text-gray-900 font-medium mt-2 capitalize">
                {achievement.status}
              </p>
            </div>
          </div>

          {achievement.status === 'pending' && (
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
              <p className="text-sm text-yellow-800">
                This achievement is pending review. An administrator will review and approve or reject it soon.
              </p>
            </div>
          )}

          {achievement.status === 'approved' && (
            <div className="bg-green-50 border border-green-200 rounded-lg p-4">
              <p className="text-sm text-green-800">
                Great! This achievement has been approved by an administrator.
              </p>
            </div>
          )}

          {achievement.status === 'rejected' && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4">
              <p className="text-sm text-red-800">
                This achievement was rejected by an administrator. You may edit and resubmit it.
              </p>
            </div>
          )}

          <div className="flex gap-3 pt-4">
            <Link href={`/achievements/${achievement.id}/edit`}>
              <Button className="flex items-center gap-2">
                <Edit className="w-4 h-4" />
                Edit
              </Button>
            </Link>
            <Button variant="destructive" className="flex items-center gap-2">
              <Trash2 className="w-4 h-4" />
              Delete
            </Button>
          </div>
        </Card>
      </div>
    </div>
  )
}
