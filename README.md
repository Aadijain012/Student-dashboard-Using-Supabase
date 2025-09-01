# Student Dashboard - Full Stack Application

A modern student dashboard built with Next.js, TypeScript, and Supabase that allows students to view upcoming lessons and mark them as complete.

## Features

- 🔐 **Authentication**: Secure login system with Supabase Auth
- 📊 **Dashboard**: Overview of upcoming and completed lessons
- ✅ **Lesson Management**: Mark lessons as complete with real-time updates
- 📱 **Responsive Design**: Works on desktop and mobile devices
- 🎨 **Modern UI**: Clean, professional interface inspired by TestPrep design

## Tech Stack

- **Frontend**: Next.js 15, TypeScript, Tailwind CSS
- **Backend**: Supabase (PostgreSQL, Auth, Real-time)
- **Icons**: Lucide React
- **Styling**: Tailwind CSS with custom components

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn
- Supabase account

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd student-dashboard
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up Supabase**
   - Create a new project at [supabase.com](https://supabase.com)
   - Go to Settings > API to get your project URL and anon key
   - Create a `.env.local` file in the root directory:

   ```env
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
   SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
   ```

4. **Set up the database**
   - Go to your Supabase project SQL editor
   - Run the SQL commands from `database-schema.sql`
   - This will create the necessary tables and policies

5. **Run the development server**
   ```bash
   npm run dev
   ```

6. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## Database Schema

### Students Table
- `id`: UUID (references auth.users)
- `email`: TEXT (unique)
- `full_name`: TEXT
- `grade`: TEXT
- `created_at`: TIMESTAMP

### Lessons Table
- `id`: UUID (primary key)
- `title`: TEXT
- `description`: TEXT
- `scheduled_date`: TIMESTAMP
- `duration_minutes`: INTEGER
- `subject`: TEXT
- `is_completed`: BOOLEAN
- `student_id`: UUID (references students)
- `created_at`: TIMESTAMP

## Project Structure

```
src/
├── app/
│   ├── dashboard/
│   │   └── page.tsx          # Main dashboard page
│   ├── login/
│   │   └── page.tsx          # Login page
│   └── page.tsx              # Home page (redirects to login)
├── components/
│   ├── auth/
│   │   └── LoginForm.tsx     # Login form component
│   └── dashboard/
│       └── LessonCard.tsx    # Individual lesson card
├── lib/
│   └── supabase.ts          # Supabase client and types
└── middleware.ts            # Authentication middleware
```

## Features in Detail

### Authentication
- Email/password login
- Automatic session management
- Protected routes with middleware
- Automatic redirects based on auth state

### Dashboard
- Overview statistics (upcoming, completed, completion rate)
- Upcoming lessons with completion functionality
- Recently completed lessons
- Responsive grid layout

### Lesson Management
- View lesson details (title, description, date, duration, subject)
- Mark lessons as complete with real-time updates
- Visual indicators for completed vs upcoming lessons
- Sort by scheduled date

## Deployment

### Vercel (Recommended)
1. Push your code to GitHub
2. Connect your repository to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy

### Other Platforms
The app can be deployed to any platform that supports Next.js:
- Netlify
- Railway
- DigitalOcean App Platform

## Environment Variables

Make sure to set these environment variables:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support, please open an issue in the GitHub repository or contact the development team.
