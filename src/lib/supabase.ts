import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://nbrlcjcbtbvkabylyesn.supabase.co'
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

// Create Supabase client
export const supabase = supabaseKey 
  ? createClient(supabaseUrl, supabaseKey)
  : null

// Demo data for testing without Supabase
export const demoLessons = [
  {
    id: '1',
    title: 'Introduction to Algebra',
    description: 'Learn the basics of algebraic expressions and equations',
    scheduled_date: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(), // Tomorrow
    duration_minutes: 60,
    subject: 'Mathematics',
    is_completed: false,
    student_id: 'demo-user',
    created_at: new Date().toISOString()
  },
  {
    id: '2',
    title: 'English Literature Analysis',
    description: 'Analyze classic literature and improve reading comprehension',
    scheduled_date: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString(), // Day after tomorrow
    duration_minutes: 90,
    subject: 'English',
    is_completed: false,
    student_id: 'demo-user',
    created_at: new Date().toISOString()
  },
  {
    id: '3',
    title: 'Physics Fundamentals',
    description: 'Understanding motion, forces, and energy',
    scheduled_date: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString(),
    duration_minutes: 75,
    subject: 'Physics',
    is_completed: false,
    student_id: 'demo-user',
    created_at: new Date().toISOString()
  },
  {
    id: '4',
    title: 'History of World Wars',
    description: 'Study the causes and effects of major world conflicts',
    scheduled_date: new Date(Date.now() + 4 * 24 * 60 * 60 * 1000).toISOString(),
    duration_minutes: 60,
    subject: 'History',
    is_completed: false,
    student_id: 'demo-user',
    created_at: new Date().toISOString()
  }
]

// Database types
export interface Lesson {
  id: string
  title: string
  description: string
  scheduled_date: string
  duration_minutes: number
  subject: string
  is_completed: boolean
  student_id: string
  created_at: string
}

export interface Student {
  id: string
  email: string
  full_name: string
  grade: string
  created_at: string
}

// Demo user for testing
export const demoUser = {
  id: 'demo-user',
  email: 'student@example.com',
  full_name: 'Demo Student',
  grade: 'Grade 10'
}
