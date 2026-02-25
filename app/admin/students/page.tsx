'use client'

import { useAuth } from '@/lib/auth-context'
import { useRouter } from 'next/navigation'
import { Navbar } from '@/components/navbar'
import { mockStudents } from '@/lib/mock-data'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'

export default function StudentsPage() {
  const { user } = useAuth()
  const router = useRouter()

  // Redirect non-admins
  if (user && user.role !== 'admin') {
    router.push('/dashboard')
    return null
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="max-w-6xl mx-auto p-6">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Student Management</h1>
          <p className="text-gray-600 mt-2">
            View all students and their achievement statistics
          </p>
        </div>

        <Card className="overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Student Name</TableHead>
                <TableHead>Email</TableHead>
                <TableHead className="text-center">Total</TableHead>
                <TableHead className="text-center">Approved</TableHead>
                <TableHead className="text-center">Pending</TableHead>
                <TableHead className="text-center">Rejected</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mockStudents.map((student) => (
                <TableRow key={student.id}>
                  <TableCell className="font-medium">{student.name}</TableCell>
                  <TableCell>{student.email}</TableCell>
                  <TableCell className="text-center">
                    <Badge variant="outline">{student.totalAchievements}</Badge>
                  </TableCell>
                  <TableCell className="text-center">
                    <Badge className="bg-green-100 text-green-800">
                      {student.approvedAchievements}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-center">
                    <Badge className="bg-yellow-100 text-yellow-800">
                      {student.pendingAchievements}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-center">
                    <Badge className="bg-red-100 text-red-800">
                      {student.rejectedAchievements}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Card>

        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card className="p-6 text-center">
            <p className="text-sm text-gray-600">Total Students</p>
            <p className="text-3xl font-bold text-blue-600 mt-2">{mockStudents.length}</p>
          </Card>
          <Card className="p-6 text-center">
            <p className="text-sm text-gray-600">Total Achievements</p>
            <p className="text-3xl font-bold text-indigo-600 mt-2">
              {mockStudents.reduce((sum, s) => sum + s.totalAchievements, 0)}
            </p>
          </Card>
          <Card className="p-6 text-center">
            <p className="text-sm text-gray-600">Avg per Student</p>
            <p className="text-3xl font-bold text-purple-600 mt-2">
              {(mockStudents.reduce((sum, s) => sum + s.totalAchievements, 0) /
                mockStudents.length).toFixed(1)}
            </p>
          </Card>
        </div>
      </div>
    </div>
  )
}
