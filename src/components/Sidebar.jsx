import React from 'react'
import { useApp } from '../hooks/useApp'
import { Avatar } from './UI'

const STUDENT_NAV = [
  { id: 'dashboard', icon: '🏠', label: 'Dashboard' },
  { id: 'lessons', icon: '📚', label: 'My Lessons' },
  { id: 'quiz', icon: '🧠', label: 'Quizzes' },
  { id: 'progress', icon: '📊', label: 'Progress' },
  { id: 'achievements', icon: '🏆', label: 'Achievements' },
  { id: 'tutor', icon: '🤖', label: 'AI Tutor' },
  { id: 'profile', icon: '👤', label: 'Profile' },
]

const TEACHER_NAV = [
  { id: 'admin-dashboard', icon: '📊', label: 'Dashboard' },
  { id: 'admin-students', icon: '👥', label: 'Students' },
  { id: 'admin-lessons', icon: '📚', label: 'Lesson Library' },
  { id: 'admin-analytics', icon: '📈', label: 'Analytics' },
]

export default function Sidebar() {
  const { state, dispatch } = useApp()
  const { user, role, page } = state
  const nav = role === 'teacher' ? TEACHER_NAV : STUDENT_NAV

  const go = (id) => dispatch({ type: 'SET_PAGE', payload: id })

  return (
    <aside className="w-60 bg-white border-r border-slate-100 flex flex-col h-screen sticky top-0 flex-shrink-0">
      {/* Logo */}
      <div className="px-4 pt-5 pb-4 flex items-center gap-3">
        <div className="w-9 h-9 bg-primary-500 rounded-xl flex items-center justify-center text-xl flex-shrink-0">🎓</div>
        <div>
          <div className="text-sm font-black text-slate-900 font-display leading-tight">AdaptLearn</div>
          <div className="text-[10px] text-slate-400">{role === 'teacher' ? 'Teacher Panel' : 'Learning Platform'}</div>
        </div>
      </div>

      {/* Nav */}
      <div className="flex-1 overflow-y-auto px-2 py-2">
        <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider px-3 py-2">
          {role === 'teacher' ? 'Admin Menu' : 'Student Menu'}
        </div>
        {nav.map(item => (
          <button key={item.id}
            onClick={() => go(item.id)}
            className={`nav-item mb-0.5 ${page === item.id ? 'nav-item-active' : ''}`}
          >
            <span className="text-lg w-6 text-center">{item.icon}</span>
            <span>{item.label}</span>
            {item.id === 'tutor' && (
              <span className="ml-auto w-2 h-2 bg-green-400 rounded-full animate-pulse-soft" />
            )}
          </button>
        ))}
      </div>

      {/* Footer */}
      <div className="p-3 border-t border-slate-100">
        <div className="flex items-center gap-2.5 bg-slate-50 rounded-xl px-3 py-2.5">
          <Avatar initials={user?.avatar} color={user?.color} size="sm" />
          <div className="flex-1 min-w-0">
            <div className="text-xs font-bold text-slate-700 truncate">{user?.name}</div>
            <div className="text-[10px] text-slate-400">
              {role === 'teacher' ? user?.subject : `⭐ ${user?.points} pts · Lvl ${user?.level}`}
            </div>
          </div>
        </div>
        <button
          onClick={() => dispatch({ type: 'LOGOUT' })}
          className="btn-ghost w-full justify-center mt-2 text-xs text-slate-400 hover:text-red-500"
        >
          Sign Out
        </button>
      </div>
    </aside>
  )
}
