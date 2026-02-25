'use client'

import { useState } from 'react'
import { useAuth } from '@/lib/auth-context'
import { useRouter } from 'next/navigation'
import { Navbar } from '@/components/navbar'
import { Achievement } from '@/lib/types'
import { mockAchievements } from '@/lib/mock-data'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Check, X, Eye, AlertCircle } from 'lucide-react'
import { useState as useStateHook } from 'react'

export default function ApprovalsPage() {
  const { user } = useAuth()
  const router = useRouter()
  const [achievements, setAchievements] = useState<Achievement[]>(mockAchievements)
  const [selectedAchievement, setSelectedAchievement] = useState<Achievement | null>(null)
  const [showDialog, setShowDialog] = useState(false)
  const [action, setAction] = useState<'approve' | 'reject' | 'view' | null>(null)

  // Redirect non-admins
  if (user && user.role !== 'admin') {
    router.push('/dashboard')
    return null
  }

  const pendingAchievements = achievements.filter((a) => a.status === 'pending')
  const allAchievements = achievements

  const handleViewDetail = (achievement: Achievement) => {
    setSelectedAchievement(achievement)
    setAction('view')
    setShowDialog(true)
  }

  const handleApprove = (achievement: Achievement) => {
    setSelectedAchievement(achievement)
    setAction('approve')
    setShowDialog(true)
  }

  const handleReject = (achievement: Achievement) => {
    setSelectedAchievement(achievement)
    setAction('reject')
    setShowDialog(true)
  }

  const confirmAction = () => {
    if (!selectedAchievement) return

    const updated = achievements.map((a) => {
      if (a.id === selectedAchievement.id) {
        if (action === 'approve') {
          return { ...a, status: 'approved' as const }
        } else if (action === 'reject') {
          return { ...a, status: 'rejected' as const }
        }
      }
      return a
    })

    setAchievements(updated)
    setShowDialog(false)
    setSelectedAchievement(null)
    setAction(null)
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
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="max-w-6xl mx-auto p-6">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Achievement Approvals</h1>
          <p className="text-gray-600 mt-2">Review and manage student achievement submissions</p>
        </div>

        <Tabs defaultValue="pending" className="space-y-6">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="pending">
              Pending ({pendingAchievements.length})
            </TabsTrigger>
            <TabsTrigger value="all">
              All ({allAchievements.length})
            </TabsTrigger>
          </TabsList>

          <TabsContent value="pending" className="space-y-4">
            {pendingAchievements.length === 0 ? (
              <Card className="p-8 text-center">
                <AlertCircle className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-600 font-medium">No pending achievements</p>
              </Card>
            ) : (
              pendingAchievements.map((achievement) => (
                <Card key={achievement.id} className="p-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900">{achievement.title}</h3>
                      <p className="text-sm text-gray-600 mt-1">
                        <strong>Student:</strong> {achievement.studentName}
                      </p>
                      <p className="text-sm text-gray-600">
                        <strong>Email:</strong> {achievement.studentEmail}
                      </p>
                      <p className="text-sm text-gray-700 mt-3">{achievement.description}</p>
                      <div className="flex flex-wrap gap-2 mt-4">
                        <Badge className={categoryColors[achievement.category]}>
                          {achievement.category}
                        </Badge>
                        <span className="text-xs text-gray-500 self-center">
                          Achievement Date: {new Date(achievement.date).toLocaleDateString()}
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-col gap-3 justify-center">
                      <Button
                        onClick={() => handleViewDetail(achievement)}
                        variant="outline"
                        className="flex items-center gap-2"
                      >
                        <Eye className="w-4 h-4" />
                        View Details
                      </Button>
                      <Button
                        onClick={() => handleApprove(achievement)}
                        className="bg-green-600 hover:bg-green-700 text-white flex items-center gap-2"
                      >
                        <Check className="w-4 h-4" />
                        Approve
                      </Button>
                      <Button
                        onClick={() => handleReject(achievement)}
                        variant="destructive"
                        className="flex items-center gap-2"
                      >
                        <X className="w-4 h-4" />
                        Reject
                      </Button>
                    </div>
                  </div>
                </Card>
              ))
            )}
          </TabsContent>

          <TabsContent value="all" className="space-y-4">
            {allAchievements.map((achievement) => (
              <Card key={achievement.id} className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <h3 className="text-lg font-semibold text-gray-900">{achievement.title}</h3>
                      <Badge
                        className={
                          achievement.status === 'approved'
                            ? 'bg-green-100 text-green-800'
                            : achievement.status === 'rejected'
                            ? 'bg-red-100 text-red-800'
                            : 'bg-yellow-100 text-yellow-800'
                        }
                      >
                        {achievement.status.charAt(0).toUpperCase() + achievement.status.slice(1)}
                      </Badge>
                    </div>
                    <p className="text-sm text-gray-600 mt-1">
                      <strong>Student:</strong> {achievement.studentName}
                    </p>
                    <p className="text-sm text-gray-600">
                      <strong>Email:</strong> {achievement.studentEmail}
                    </p>
                    <p className="text-sm text-gray-700 mt-3">{achievement.description}</p>
                    <div className="flex flex-wrap gap-2 mt-4">
                      <Badge className={categoryColors[achievement.category]}>
                        {achievement.category}
                      </Badge>
                    </div>
                  </div>

                  <div className="flex flex-col gap-3 justify-center">
                    <Button
                      onClick={() => handleViewDetail(achievement)}
                      variant="outline"
                      className="flex items-center gap-2"
                    >
                      <Eye className="w-4 h-4" />
                      View Details
                    </Button>
                    {achievement.status === 'pending' && (
                      <>
                        <Button
                          onClick={() => handleApprove(achievement)}
                          className="bg-green-600 hover:bg-green-700 text-white flex items-center gap-2"
                        >
                          <Check className="w-4 h-4" />
                          Approve
                        </Button>
                        <Button
                          onClick={() => handleReject(achievement)}
                          variant="destructive"
                          className="flex items-center gap-2"
                        >
                          <X className="w-4 h-4" />
                          Reject
                        </Button>
                      </>
                    )}
                  </div>
                </div>
              </Card>
            ))}
          </TabsContent>
        </Tabs>
      </div>

      {/* Dialog for view/confirm action */}
      <Dialog open={showDialog} onOpenChange={setShowDialog}>
        <DialogContent className="max-w-2xl">
          {selectedAchievement && action === 'view' && (
            <>
              <DialogHeader>
                <DialogTitle>Achievement Details</DialogTitle>
                <DialogDescription>Full information about this achievement submission</DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div>
                  <p className="text-sm font-medium text-gray-700">Title</p>
                  <p className="text-gray-900 font-semibold">{selectedAchievement.title}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-700">Student</p>
                  <p className="text-gray-900">{selectedAchievement.studentName}</p>
                  <p className="text-sm text-gray-600">{selectedAchievement.studentEmail}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-700">Description</p>
                  <p className="text-gray-900">{selectedAchievement.description}</p>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm font-medium text-gray-700">Category</p>
                    <Badge className={categoryColors[selectedAchievement.category]}>
                      {selectedAchievement.category}
                    </Badge>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-700">Achievement Date</p>
                    <p className="text-gray-900">
                      {new Date(selectedAchievement.date).toLocaleDateString()}
                    </p>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm font-medium text-gray-700">Submission Date</p>
                    <p className="text-gray-900">
                      {new Date(selectedAchievement.submittedDate).toLocaleDateString()}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-700">Status</p>
                    <Badge
                      className={
                        selectedAchievement.status === 'approved'
                          ? 'bg-green-100 text-green-800'
                          : selectedAchievement.status === 'rejected'
                          ? 'bg-red-100 text-red-800'
                          : 'bg-yellow-100 text-yellow-800'
                      }
                    >
                      {selectedAchievement.status.charAt(0).toUpperCase() +
                        selectedAchievement.status.slice(1)}
                    </Badge>
                  </div>
                </div>
              </div>
              <div className="flex justify-end gap-3 mt-6">
                <Button variant="outline" onClick={() => setShowDialog(false)}>
                  Close
                </Button>
              </div>
            </>
          )}

          {selectedAchievement && action === 'approve' && (
            <>
              <DialogHeader>
                <DialogTitle>Approve Achievement</DialogTitle>
                <DialogDescription>
                  Are you sure you want to approve this achievement?
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <div className="bg-blue-50 p-4 rounded-lg">
                  <p className="font-semibold text-gray-900">{selectedAchievement.title}</p>
                  <p className="text-sm text-gray-600 mt-1">
                    by {selectedAchievement.studentName}
                  </p>
                </div>
              </div>
              <div className="flex justify-end gap-3">
                <Button variant="outline" onClick={() => setShowDialog(false)}>
                  Cancel
                </Button>
                <Button
                  onClick={confirmAction}
                  className="bg-green-600 hover:bg-green-700 text-white"
                >
                  <Check className="w-4 h-4 mr-2" />
                  Confirm Approval
                </Button>
              </div>
            </>
          )}

          {selectedAchievement && action === 'reject' && (
            <>
              <DialogHeader>
                <DialogTitle>Reject Achievement</DialogTitle>
                <DialogDescription>
                  Are you sure you want to reject this achievement?
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <div className="bg-red-50 p-4 rounded-lg">
                  <p className="font-semibold text-gray-900">{selectedAchievement.title}</p>
                  <p className="text-sm text-gray-600 mt-1">
                    by {selectedAchievement.studentName}
                  </p>
                </div>
              </div>
              <div className="flex justify-end gap-3">
                <Button variant="outline" onClick={() => setShowDialog(false)}>
                  Cancel
                </Button>
                <Button onClick={confirmAction} variant="destructive">
                  <X className="w-4 h-4 mr-2" />
                  Confirm Rejection
                </Button>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
