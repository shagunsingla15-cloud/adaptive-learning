import React, { useState } from 'react'
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  LineChart, Line, CartesianGrid, PieChart, Pie, Cell, Legend,
} from 'recharts'
import { useApp } from '../hooks/useApp'
import { LESSONS, capitalize, subjectKey } from '../data/mockData'
import { Avatar, ProgressBar, StatCard } from '../components/UI'

// ─── Teacher Dashboard ────────────────────────────────────────────────────────
export function TeacherDashboard() {
  const { state } = useApp()
  const students = state.students

  const avgProgress = Math.round(
    students.reduce((sum, s) => sum + Object.values(s.progress).reduce((a, b) => a + b, 0) / 4, 0) / students.length
  )
  const totalCompleted = students.reduce((sum, s) => sum + s.completed.length, 0)

  const classData = students.map(s => ({
    name: s.name.split(' ')[0],
    Math: s.progress.math,
    Reading: s.progress.reading,
    Science: s.progress.science,
    Social: s.progress.social,
  }))

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <StatCard icon="👥" label="Total Students" value={students.length} color="text-primary-600" />
        <StatCard icon="📊" label="Avg Progress" value={`${avgProgress}%`} color="text-emerald-600" />
        <StatCard icon="📚" label="Lessons Completed" value={totalCompleted} color="text-amber-500" />
        <StatCard icon="🎓" label="Active Lessons" value={LESSONS.length} color="text-blue-500" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Students table */}
        <div className="card p-5">
          <h2 className="font-bold text-slate-800 mb-4">👥 Student Overview</h2>
          <div className="space-y-0">
            {students.map(s => {
              const avg = Math.round(Object.values(s.progress).reduce((a, b) => a + b, 0) / 4)
              const statusColor = avg >= 75 ? 'badge-green' : avg >= 50 ? 'badge-amber' : 'badge-red'
              const statusLabel = avg >= 75 ? 'On Track' : avg >= 50 ? 'Progressing' : 'Needs Help'
              return (
                <div key={s.id} className="flex items-center gap-3 py-3 border-b border-slate-50 last:border-0">
                  <Avatar initials={s.avatar} color={s.color} size="sm" />
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-semibold text-slate-700">{s.name}</div>
                    <div className="text-xs text-slate-400">{capitalize(s.disability)} · {capitalize(s.style)}</div>
                  </div>
                  <div className="w-24 hidden sm:block">
                    <div className="text-xs text-slate-500 mb-1 text-right">{avg}%</div>
                    <ProgressBar value={avg} color="bg-primary-500" />
                  </div>
                  <span className={`badge ${statusColor} flex-shrink-0`}>{statusLabel}</span>
                </div>
              )
            })}
          </div>
        </div>

        {/* Class performance chart */}
        <div className="card p-5">
          <h2 className="font-bold text-slate-800 mb-4">📊 Class Performance by Subject</h2>
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={classData} margin={{ top: 5, right: 10, bottom: 5, left: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="name" tick={{ fontSize: 11 }} />
              <YAxis domain={[0, 100]} tick={{ fontSize: 11 }} />
              <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8 }} />
              <Legend wrapperStyle={{ fontSize: 11 }} />
              <Bar dataKey="Math" fill="#6366f1" radius={[4, 4, 0, 0]} />
              <Bar dataKey="Reading" fill="#10b981" radius={[4, 4, 0, 0]} />
              <Bar dataKey="Science" fill="#14b8a6" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  )
}

// ─── Admin Students ───────────────────────────────────────────────────────────
export function AdminStudents() {
  const { state, notify } = useApp()
  const [selectedId, setSelectedId] = useState(state.students[0]?.id)
  const students = state.students
  const sel = students.find(s => s.id === selectedId) || students[0]

  return (
    <div className="animate-fade-in grid grid-cols-1 lg:grid-cols-3 gap-5 items-start">
      {/* List */}
      <div className="card p-0 overflow-hidden">
        <div className="px-4 py-3 border-b border-slate-100 font-bold text-sm text-slate-700">
          Students ({students.length})
        </div>
        {students.map(s => {
          const avg = Math.round(Object.values(s.progress).reduce((a, b) => a + b, 0) / 4)
          return (
            <div key={s.id}
              onClick={() => setSelectedId(s.id)}
              className={`flex items-center gap-3 px-4 py-3 border-b border-slate-50 cursor-pointer transition-all
                ${selectedId === s.id ? 'bg-primary-50' : 'hover:bg-slate-50'}`}>
              <Avatar initials={s.avatar} color={s.color} size="sm" />
              <div className="flex-1 min-w-0">
                <div className="text-sm font-semibold text-slate-700">{s.name}</div>
                <div className="text-xs text-slate-400">{capitalize(s.disability)} · {avg}% avg</div>
              </div>
              <span className={`badge text-[10px] ${avg >= 75 ? 'badge-green' : avg >= 50 ? 'badge-amber' : 'badge-red'}`}>
                {avg}%
              </span>
            </div>
          )
        })}
      </div>

      {/* Detail */}
      {sel && (
        <div className="lg:col-span-2 space-y-4">
          <div className="card p-5">
            <div className="flex items-start gap-4 mb-4 pb-4 border-b border-slate-100">
              <Avatar initials={sel.avatar} color={sel.color} size="lg" />
              <div>
                <h2 className="text-lg font-black font-display text-slate-900">{sel.name}</h2>
                <p className="text-sm text-slate-400">{sel.email} · Grade {sel.grade}</p>
                <div className="flex gap-2 mt-2 flex-wrap">
                  <span className="badge badge-primary">{capitalize(sel.disability)}</span>
                  <span className="badge badge-blue">{capitalize(sel.style)}</span>
                  <span className="badge badge-green">Level {sel.level}</span>
                  <span className="badge badge-amber">⭐ {sel.points}pts</span>
                </div>
              </div>
            </div>
            <h3 className="font-bold text-sm text-slate-700 mb-3">Subject Progress</h3>
            <div className="space-y-3">
              {Object.entries(sel.progress).map(([subj, val]) => (
                <div key={subj}>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="font-medium text-slate-600">{capitalize(subj)}</span>
                    <span className="text-slate-400">{val}%</span>
                  </div>
                  <ProgressBar value={val} color={val >= 75 ? 'bg-emerald-500' : 'bg-primary-500'} />
                </div>
              ))}
            </div>
          </div>

          <div className="card p-5">
            <h3 className="font-bold text-sm text-slate-700 mb-3">📝 Assign Custom Lesson</h3>
            <select className="select mb-3">
              {LESSONS.map(l => <option key={l.id} value={l.id}>{l.icon} {l.title}</option>)}
            </select>
            <button onClick={() => notify(`Lesson assigned to ${sel.name}! 📚`)}
              className="btn-primary text-sm">Assign Lesson</button>
          </div>
        </div>
      )}
    </div>
  )
}

// ─── Admin Lessons ────────────────────────────────────────────────────────────
export function AdminLessons() {
  const { notify } = useApp()
  const diffBadge = (d) => d === 'easy' ? 'badge-green' : d === 'medium' ? 'badge-amber' : 'badge-red'

  return (
    <div className="animate-fade-in space-y-4">
      <div className="flex justify-between items-center">
        <span className="text-sm text-slate-500">{LESSONS.length} lessons in library</span>
        <button onClick={() => notify('Lesson creation coming soon!')} className="btn-primary text-sm">
          + Add Lesson
        </button>
      </div>
      <div className="card overflow-hidden">
        <table className="w-full">
          <thead className="bg-slate-50">
            <tr>
              {['Lesson', 'Subject', 'Format', 'Difficulty', 'Duration', 'Points'].map(h => (
                <th key={h} className="text-left px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wide">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {LESSONS.map(l => (
              <tr key={l.id} className="border-t border-slate-50 hover:bg-slate-50 transition-colors">
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2">
                    <span className="text-xl">{l.icon}</span>
                    <span className="text-sm font-semibold text-slate-700">{l.title}</span>
                  </div>
                </td>
                <td className="px-4 py-3 text-sm text-slate-600">{l.subject}</td>
                <td className="px-4 py-3"><span className="badge badge-blue text-[10px]">{l.format}</span></td>
                <td className="px-4 py-3"><span className={`badge ${diffBadge(l.difficulty)} text-[10px]`}>{l.difficulty}</span></td>
                <td className="px-4 py-3 text-sm text-slate-500">{l.duration}m</td>
                <td className="px-4 py-3 text-sm font-bold text-primary-600">+{l.points}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

// ─── Admin Analytics ─────────────────────────────────────────────────────────
export function AdminAnalytics() {
  const { state } = useApp()
  const students = state.students

  const subjects = ['math', 'reading', 'science', 'social']
  const subjectAvg = subjects.map(s => ({
    name: capitalize(s),
    value: Math.round(students.reduce((sum, st) => sum + st.progress[s], 0) / students.length),
  }))

  const weekDays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
  const engageData = weekDays.map((day, i) => {
    const entry = { day }
    students.forEach(s => { entry[s.name.split(' ')[0]] = s.weeklyActivity[i] })
    return entry
  })

  const COLORS = ['#6366f1', '#10b981', '#14b8a6', '#f59e0b']

  const leaderboard = [...students].sort((a, b) => b.points - a.points)

  return (
    <div className="space-y-5 animate-fade-in">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Subject avg */}
        <div className="card p-5">
          <h2 className="font-bold text-slate-800 mb-4">📊 Class Average by Subject</h2>
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie data={subjectAvg} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} label={({ name, value }) => `${name}: ${value}%`} labelLine={false}>
                {subjectAvg.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
              </Pie>
              <Legend wrapperStyle={{ fontSize: 11 }} />
              <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8 }} />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Leaderboard */}
        <div className="card p-5">
          <h2 className="font-bold text-slate-800 mb-4">⭐ Points Leaderboard</h2>
          <div className="space-y-0">
            {leaderboard.map((s, i) => (
              <div key={s.id} className="flex items-center gap-3 py-3 border-b border-slate-50 last:border-0">
                <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold
                  ${i === 0 ? 'bg-amber-400 text-white' : i === 1 ? 'bg-slate-300 text-white' : i === 2 ? 'bg-orange-400 text-white' : 'bg-slate-100 text-slate-500'}`}>
                  {i + 1}
                </div>
                <Avatar initials={s.avatar} color={s.color} size="sm" />
                <div className="flex-1">
                  <div className="text-sm font-semibold text-slate-700">{s.name}</div>
                  <div className="text-xs text-slate-400">Level {s.level} · {s.streak}d streak</div>
                </div>
                <div className="text-sm font-bold text-amber-500">⭐ {s.points}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Engagement chart */}
      <div className="card p-5">
        <h2 className="font-bold text-slate-800 mb-4">📈 Student Engagement (Weekly Activity Minutes)</h2>
        <ResponsiveContainer width="100%" height={220}>
          <LineChart data={engageData} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
            <XAxis dataKey="day" tick={{ fontSize: 11 }} />
            <YAxis tick={{ fontSize: 11 }} />
            <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8 }} />
            <Legend wrapperStyle={{ fontSize: 11 }} />
            {students.map((s, i) => (
              <Line key={s.id} type="monotone" dataKey={s.name.split(' ')[0]}
                stroke={['#6366f1', '#10b981', '#f59e0b'][i % 3]} strokeWidth={2}
                dot={false} />
            ))}
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
