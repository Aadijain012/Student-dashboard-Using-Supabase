-- Create students table
CREATE TABLE students (
  id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  full_name TEXT,
  grade TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create lessons table
CREATE TABLE lessons (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT,
  scheduled_date TIMESTAMP WITH TIME ZONE NOT NULL,
  duration_minutes INTEGER DEFAULT 60,
  subject TEXT NOT NULL,
  is_completed BOOLEAN DEFAULT FALSE,
  student_id UUID REFERENCES students(id) ON DELETE CASCADE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable Row Level Security
ALTER TABLE students ENABLE ROW LEVEL SECURITY;
ALTER TABLE lessons ENABLE ROW LEVEL SECURITY;

-- Create policies for students table
CREATE POLICY "Students can view own profile" ON students
  FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Students can update own profile" ON students
  FOR UPDATE USING (auth.uid() = id);

-- Create policies for lessons table
CREATE POLICY "Students can view own lessons" ON lessons
  FOR SELECT USING (auth.uid() = student_id);

CREATE POLICY "Students can update own lessons" ON lessons
  FOR UPDATE USING (auth.uid() = student_id);

-- Create function to handle new user registration
CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO students (id, email, full_name)
  VALUES (NEW.id, NEW.email, NEW.raw_user_meta_data->>'full_name');
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Create trigger for new user registration
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION handle_new_user();

-- Insert sample data (optional)
INSERT INTO students (id, email, full_name, grade) VALUES
  ('550e8400-e29b-41d4-a716-446655440000', 'student@example.com', 'John Doe', 'Grade 10');

INSERT INTO lessons (title, description, scheduled_date, duration_minutes, subject, student_id) VALUES
  ('Introduction to Algebra', 'Learn the basics of algebraic expressions and equations', NOW() + INTERVAL '1 day', 60, 'Mathematics', '550e8400-e29b-41d4-a716-446655440000'),
  ('English Literature Analysis', 'Analyze classic literature and improve reading comprehension', NOW() + INTERVAL '2 days', 90, 'English', '550e8400-e29b-41d4-a716-446655440000'),
  ('Physics Fundamentals', 'Understanding motion, forces, and energy', NOW() + INTERVAL '3 days', 75, 'Physics', '550e8400-e29b-41d4-a716-446655440000'),
  ('History of World Wars', 'Study the causes and effects of major world conflicts', NOW() + INTERVAL '4 days', 60, 'History', '550e8400-e29b-41d4-a716-446655440000');
