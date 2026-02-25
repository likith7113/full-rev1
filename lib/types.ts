export type AchievementStatus = 'pending' | 'approved' | 'rejected'
export type AchievementCategory = 'Sports' | 'Academics' | 'Arts' | 'Leadership' | 'Community Service' | 'Technology'

export interface Achievement {
  id: string
  studentId: string
  studentName: string
  studentEmail: string
  title: string
  description: string
  category: AchievementCategory
  date: string
  status: AchievementStatus
  submittedDate: string
  createdAt: string
  updatedAt: string
}

export interface Student {
  id: string
  name: string
  email: string
  totalAchievements: number
  approvedAchievements: number
  pendingAchievements: number
  rejectedAchievements: number
}
