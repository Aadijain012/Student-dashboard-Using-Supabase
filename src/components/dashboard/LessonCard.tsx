'use client'

import { useState } from 'react'
import { Lesson } from '@/lib/supabase'
import { CheckCircle, Clock, BookOpen } from 'lucide-react'

interface LessonCardProps {
  lesson: Lesson
  onComplete: (lessonId: string) => Promise<void>
}

export default function LessonCard({ lesson, onComplete }: LessonCardProps) {
  const [isCompleting, setIsCompleting] = useState(false)

  const handleComplete = async () => {
    setIsCompleting(true)
    try {
      await onComplete(lesson.id)
    } finally {
      setIsCompleting(false)
    }
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    })
  }

  const formatTime = (dateString: string) => {
    return new Date(dateString).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
    })
  }

  return (
    <div className={`bg-white rounded-lg shadow-md p-6 border-l-4 ${
      lesson.is_completed 
        ? 'border-green-500 bg-green-50' 
        : 'border-blue-500'
    }`}>
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="flex items-center space-x-2 mb-2">
            <BookOpen className="h-5 w-5 text-blue-600" />
            <span className="text-sm font-medium text-blue-600 bg-blue-100 px-2 py-1 rounded-full">
              {lesson.subject}
            </span>
          </div>
          
          <h3 className="text-lg font-semibold text-gray-900 mb-2">
            {lesson.title}
          </h3>
          
          <p className="text-gray-600 mb-4">
            {lesson.description}
          </p>
          
          <div className="flex items-center space-x-4 text-sm text-gray-500">
            <div className="flex items-center space-x-1">
              <Clock className="h-4 w-4" />
              <span>{formatDate(lesson.scheduled_date)} at {formatTime(lesson.scheduled_date)}</span>
            </div>
            <div className="flex items-center space-x-1">
              <span>•</span>
              <span>{lesson.duration_minutes} minutes</span>
            </div>
          </div>
        </div>
        
        <div className="ml-4">
          {lesson.is_completed ? (
            <div className="flex items-center space-x-2 text-green-600">
              <CheckCircle className="h-6 w-6" />
              <span className="font-medium">Completed</span>
            </div>
          ) : (
            <button
              onClick={handleComplete}
              disabled={isCompleting}
              className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isCompleting ? 'Marking...' : 'Mark Complete'}
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
