import { Achievement } from '@/lib/types'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { formatDate } from '@/lib/utils'
import Link from 'next/link'

interface AchievementCardProps {
  achievement: Achievement
  showStudent?: boolean
}

export function AchievementCard({ achievement, showStudent = false }: AchievementCardProps) {
  const statusColors = {
    pending: 'bg-yellow-100 text-yellow-800',
    approved: 'bg-green-100 text-green-800',
    rejected: 'bg-red-100 text-red-800',
  }

  const categoryColors: Record<string, string> = {
    Sports: 'bg-orange-100 text-orange-800',
    Academics: 'bg-blue-100 text-blue-800',
    Arts: 'bg-purple-100 text-purple-800',
    Leadership: 'bg-indigo-100 text-indigo-800',
    'Community Service': 'bg-green-100 text-green-800',
    Technology: 'bg-cyan-100 text-cyan-800',
  }

  return (
    <Card className="p-6 hover:shadow-lg transition-shadow">
      <div className="space-y-3">
        <div className="flex justify-between items-start gap-4">
          <div className="flex-1">
            <h3 className="font-semibold text-lg text-gray-900">{achievement.title}</h3>
            {showStudent && (
              <p className="text-sm text-gray-600 mt-1">{achievement.studentName}</p>
            )}
          </div>
          <Badge className={statusColors[achievement.status]}>
            {achievement.status.charAt(0).toUpperCase() + achievement.status.slice(1)}
          </Badge>
        </div>

        <p className="text-gray-700 text-sm line-clamp-2">{achievement.description}</p>

        <div className="flex flex-wrap gap-2">
          <Badge className={categoryColors[achievement.category]}>
            {achievement.category}
          </Badge>
          <span className="text-xs text-gray-500">
            {formatDate(achievement.date)}
          </span>
        </div>

        {showStudent && (
          <div className="pt-2 border-t">
            <p className="text-xs text-gray-600">
              Submitted: {formatDate(achievement.submittedDate)}
            </p>
          </div>
        )}
      </div>
    </Card>
  )
}
