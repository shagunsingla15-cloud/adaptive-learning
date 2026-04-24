import React from 'react'
import { AppProvider, useApp } from './hooks/useApp'
import AuthPage from './pages/AuthPage'
import Sidebar from './components/Sidebar'
import { A11yBar, Notification } from './components/UI'
import DashboardPage from './pages/DashboardPage'
import LessonsPage from './pages/LessonsPage'
import QuizPage from './pages/QuizPage'
import ProgressPage from './pages/ProgressPage'
import { AchievementsPage, TutorPage, ProfilePage } from './pages/StudentPages'
import { TeacherDashboard, AdminStudents, AdminLessons, AdminAnalytics } from './pages/TeacherPages'

const PAGE_TITLES = {
  dashboard: { title: 'Learning Dashboard', sub: "Welcome back! Here's your overview." },
  lessons: { title: 'My Lessons', sub: 'AI-personalized lessons just for you.' },
  quiz: { title: 'Adaptive Quiz', sub: 'Questions adapt to your level.' },
  progress: { title: 'My Progress', sub: 'Track your learning journey.' },
  achievements: { title: 'Achievements', sub: 'Your badges and rewards.' },
  tutor: { title: 'AI Tutor', sub: 'Chat with your personal AI tutor.' },
  profile: { title: 'My Profile', sub: 'Manage your learning preferences.' },
  'admin-dashboard': { title: 'Teacher Dashboard', sub: 'Overview of all students.' },
  'admin-students': { title: 'Student Management', sub: 'Monitor your students.' },
  'admin-lessons': { title: 'Lesson Library', sub: 'Browse and assign lessons.' },
  'admin-analytics': { title: 'Analytics', sub: 'Deep dive into learning data.' },
}

function MainHeader() {
  const { state } = useApp()
  const { page, user } = state
  const info = PAGE_TITLES[page] || PAGE_TITLES.dashboard
  const today = new Date().toLocaleDateString('en-IN', {
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric',
  })

  return (
    <header className="bg-white border-b border-slate-100 px-6 py-4 flex items-center justify-between sticky top-0 z-10">
      <div>
        <h1 className="text-lg font-black text-slate-900 font-display">{info.title}</h1>
        <p className="text-xs text-slate-400 mt-0.5">{info.sub}</p>
      </div>
      <div className="flex items-center gap-3">
        <span className="text-xs text-slate-300 hidden sm:block">{today}</span>
        {user && (
          <div className="w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0"
            style={{ background: `${user.color}20`, color: user.color }}>
            {user.avatar}
          </div>
        )}
      </div>
    </header>
  )
}

function StudentContent() {
  const { state } = useApp()
  const { page } = state
  switch (page) {
    case 'dashboard':    return <DashboardPage />
    case 'lessons':      return <LessonsPage />
    case 'quiz':         return <QuizPage />
    case 'progress':     return <ProgressPage />
    case 'achievements': return <AchievementsPage />
    case 'tutor':        return <TutorPage />
    case 'profile':      return <ProfilePage />
    default:             return <DashboardPage />
  }
}

function TeacherContent() {
  const { state } = useApp()
  const { page } = state
  switch (page) {
    case 'admin-dashboard': return <TeacherDashboard />
    case 'admin-students':  return <AdminStudents />
    case 'admin-lessons':   return <AdminLessons />
    case 'admin-analytics': return <AdminAnalytics />
    default:                return <TeacherDashboard />
  }
}

function AppShell() {
  const { state } = useApp()
  const { user, role } = state

  if (!user) return <AuthPage />

  return (
    <div className="flex h-screen overflow-hidden bg-slate-50">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <A11yBar />
        <MainHeader />
        <main className="flex-1 overflow-y-auto p-6">
          {role === 'teacher' ? <TeacherContent /> : <StudentContent />}
        </main>
      </div>
      <Notification />
    </div>
  )
}

export default function App() {
  return (
    <AppProvider>
      <AppShell />
    </AppProvider>
  )
}
