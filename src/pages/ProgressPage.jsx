import React from 'react'
import {
  RadarChart, Radar, PolarGrid, PolarAngleAxis, ResponsiveContainer,
  BarChart, Bar, XAxis, YAxis, Tooltip, LineChart, Line, CartesianGrid,
} from 'recharts'
import { useApp } from '../hooks/useApp'
import { LESSONS, capitalize } from '../data/mockData'
import { ProgressBar, StatCard } from '../components/UI'

export default function ProgressPage() {
  const { currentStudent } = useApp()
  const s = currentStudent
  if (!s) return null

  const radarData = Object.entries(s.progress).map(([key, val]) => ({
    subject: capitalize(key), score: val, fullMark: 100,
  }))

  const weekDays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
  const weekData = s.weeklyActivity.map((mins, i) => ({ day: weekDays[i], minutes: mins }))

  const monthData = s.monthlyProgress.map((score, i) => ({
    week: `Week ${i + 1}`, score,
  }))

  const subjectColors = {
    math: '#6366f1', reading: '#10b981', science: '#14b8a6', social: '#f59e0b',
  }

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <StatCard icon="⭐" label="Total Points" value={s.points} color="text-amber-500" />
        <StatCard icon="🏅" label="Level" value={s.level} color="text-primary-600" />
        <StatCard icon="🔥" label="Day Streak" value={`${s.streak}d`} color="text-red-500" />
        <StatCard icon="📚" label="Completed" value={`${s.completed.length}/${LESSONS.length}`} color="text-emerald-600" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Radar */}
        <div className="card p-5">
          <h2 className="font-bold text-slate-800 mb-4">📊 Subject Performance</h2>
          <ResponsiveContainer width="100%" height={220}>
            <RadarChart data={radarData}>
              <PolarGrid stroke="#e2e8f0" />
              <PolarAngleAxis dataKey="subject" tick={{ fontSize: 12, fill: '#64748b' }} />
              <Radar name="Score" dataKey="score" stroke="#6366f1" fill="#6366f1" fillOpacity={0.2} />
            </RadarChart>
          </ResponsiveContainer>
        </div>

        {/* Weekly activity */}
        <div className="card p-5">
          <h2 className="font-bold text-slate-800 mb-4">📅 Weekly Activity (minutes)</h2>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={weekData} margin={{ top: 5, right: 10, bottom: 5, left: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="day" tick={{ fontSize: 11, fill: '#94a3b8' }} />
              <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} />
              <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8, border: '1px solid #e2e8f0' }} />
              <Bar dataKey="minutes" fill="#6366f1" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Monthly progress */}
      <div className="card p-5">
        <h2 className="font-bold text-slate-800 mb-4">📈 Monthly Progress Trend</h2>
        <ResponsiveContainer width="100%" height={180}>
          <LineChart data={monthData} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
            <XAxis dataKey="week" tick={{ fontSize: 11, fill: '#94a3b8' }} />
            <YAxis domain={[0, 100]} tick={{ fontSize: 11, fill: '#94a3b8' }} />
            <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8, border: '1px solid #e2e8f0' }} />
            <Line type="monotone" dataKey="score" stroke="#6366f1" strokeWidth={2.5}
              dot={{ fill: '#6366f1', r: 5 }} activeDot={{ r: 7 }} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Subject breakdown */}
      <div className="card p-5">
        <h2 className="font-bold text-slate-800 mb-4">🎯 Subject Breakdown</h2>
        <div className="space-y-4">
          {Object.entries(s.progress).map(([subj, val]) => (
            <div key={subj}>
              <div className="flex justify-between text-sm mb-2">
                <span className="font-semibold text-slate-700">{capitalize(subj)}</span>
                <div className="flex items-center gap-2">
                  <span className="text-slate-500">{val}%</span>
                  <span className={`badge text-[10px] ${val >= 75 ? 'badge-green' : val >= 50 ? 'badge-amber' : 'badge-red'}`}>
                    {val >= 75 ? 'Strong' : val >= 50 ? 'Progress' : 'Needs Work'}
                  </span>
                </div>
              </div>
              <ProgressBar value={val} color="" style={{ '--fill': subjectColors[subj] }}
                className="h-3"
              />
              <div className="progress-track h-3">
                <div className="progress-fill h-3" style={{ width: `${val}%`, background: subjectColors[subj] }} />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Learning Journey */}
      <div className="card p-5">
        <h2 className="font-bold text-slate-800 mb-4">🗺️ Learning Journey</h2>
        <div className="flex items-center gap-0 overflow-x-auto pb-2">
          {LESSONS.map((l, i) => {
            const done = s.completed.includes(l.id)
            return (
              <div key={l.id} className="flex items-center flex-shrink-0">
                <div className="flex flex-col items-center gap-2 w-16">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center text-lg border-2 transition-all
                    ${done ? 'border-emerald-400 bg-emerald-50' : 'border-slate-200 bg-slate-50'}`}>
                    {done ? '✅' : l.icon}
                  </div>
                  <div className="text-[9px] text-center text-slate-400 leading-tight max-w-[60px]">{l.title}</div>
                </div>
                {i < LESSONS.length - 1 && (
                  <div className={`w-6 h-0.5 flex-shrink-0 mb-4 ${done ? 'bg-emerald-300' : 'bg-slate-200'}`} />
                )}
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
