'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { supabase, Lesson, demoLessons, demoUser } from '@/lib/supabase'
import LessonCard from '@/components/dashboard/LessonCard'
import { LogOut, Calendar, User, BookOpen } from 'lucide-react'

export default function Dashboard() {
  const [lessons, setLessons] = useState<Lesson[]>([])
  const [loading, setLoading] = useState(true)
  const [user, setUser] = useState<any>(null)
  const [isDemoMode, setIsDemoMode] = useState(false)
  const router = useRouter()

  useEffect(() => {
    checkUser()
    fetchLessons()
  }, [])

  const checkUser = async () => {
    if (supabase) {
      // Real Supabase authentication
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) {
        router.push('/login')
      } else {
        setUser(user)
      }
    } else {
      // Demo mode
      const demoUserData = localStorage.getItem('demoUser')
      const demoMode = localStorage.getItem('demoMode')
      
      if (demoUserData && demoMode === 'true') {
        setUser(JSON.parse(demoUserData))
        setIsDemoMode(true)
      } else {
        router.push('/login')
      }
    }
  }

  const fetchLessons = async () => {
    try {
      if (supabase) {
        // Real Supabase data
        const { data: { user } } = await supabase.auth.getUser()
        if (!user) return

        const { data, error } = await supabase
          .from('lessons')
          .select('*')
          .eq('student_id', user.id)
          .gte('scheduled_date', new Date().toISOString())
          .order('scheduled_date', { ascending: true })

        if (error) throw error
        setLessons(data || [])
      } else {
        // Demo mode - use demo data
        setLessons(demoLessons)
      }
    } catch (error) {
      console.error('Error fetching lessons:', error)
      // Fallback to demo data on error
      setLessons(demoLessons)
    } finally {
      setLoading(false)
    }
  }

  const handleLogout = async () => {
    if (supabase) {
      await supabase.auth.signOut()
    } else {
      // Demo mode logout
      localStorage.removeItem('demoUser')
      localStorage.removeItem('demoMode')
    }
    router.push('/login')
  }

  const handleCompleteLesson = async (lessonId: string) => {
    try {
      if (supabase) {
        // Real Supabase update
        const { error } = await supabase
          .from('lessons')
          .update({ is_completed: true })
          .eq('id', lessonId)

        if (error) throw error
      }

      // Update local state (works for both real and demo mode)
      setLessons(prev => prev.map(lesson => 
        lesson.id === lessonId 
          ? { ...lesson, is_completed: true }
          : lesson
      ))
    } catch (error) {
      console.error('Error completing lesson:', error)
    }
  }

  const upcomingLessons = lessons.filter(lesson => !lesson.is_completed)
  const completedLessons = lessons.filter(lesson => lesson.is_completed)

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading your dashboard...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-4">
              <BookOpen className="h-8 w-8 text-blue-600" />
              <h1 className="text-2xl font-bold text-gray-900">Student Dashboard</h1>
              {isDemoMode && (
                <span className="bg-yellow-100 text-yellow-800 text-xs font-medium px-2.5 py-0.5 rounded-full">
                  Demo Mode
                </span>
              )}
            </div>
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2 text-gray-600">
                <User className="h-5 w-5" />
                <span>{user?.email}</span>
              </div>
              <button
                onClick={handleLogout}
                className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 transition-colors"
              >
                <LogOut className="h-5 w-5" />
                <span>Logout</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <Calendar className="h-8 w-8 text-blue-600" />
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Upcoming Lessons</p>
                <p className="text-2xl font-bold text-gray-900">{upcomingLessons.length}</p>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <BookOpen className="h-8 w-8 text-green-600" />
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Completed Lessons</p>
                <p className="text-2xl font-bold text-gray-900">{completedLessons.length}</p>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="h-8 w-8 bg-purple-100 rounded-full flex items-center justify-center">
                <span className="text-purple-600 font-bold">%</span>
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Completion Rate</p>
                <p className="text-2xl font-bold text-gray-900">
                  {lessons.length > 0 ? Math.round((completedLessons.length / lessons.length) * 100) : 0}%
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Upcoming Lessons */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Upcoming Lessons</h2>
          {upcomingLessons.length === 0 ? (
            <div className="bg-white rounded-lg shadow p-8 text-center">
              <Calendar className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600">No upcoming lessons scheduled.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {upcomingLessons.map((lesson) => (
                <LessonCard
                  key={lesson.id}
                  lesson={lesson}
                  onComplete={handleCompleteLesson}
                />
              ))}
            </div>
          )}
        </div>

        {/* Completed Lessons */}
        {completedLessons.length > 0 && (
          <div>
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Recently Completed</h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {completedLessons.slice(0, 4).map((lesson) => (
                <LessonCard
                  key={lesson.id}
                  lesson={lesson}
                  onComplete={handleCompleteLesson}
                />
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  )
}
