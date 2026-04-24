import React from 'react'
import { useApp } from '../hooks/useApp'
import { ProgressBar, SectionHeader, StatCard } from '../components/UI'
import { LESSONS, getRecommendedLessons, getDiffColor, capitalize } from '../data/mockData'

function LessonCard({ lesson, onOpen, isDone }) {
  return (
    <div
      onClick={() => onOpen(lesson)}
      className="card p-4 cursor-pointer hover:border-primary-200 hover:shadow-lg transition-all duration-200 group animate-slide-up"
    >
      <div className="flex items-start justify-between mb-3">
        <div className="w-11 h-11 rounded-xl flex items-center justify-center text-2xl"
          style={{ background: lesson.bgColor }}>
          {lesson.icon}
        </div>
        <span className={`badge ${isDone ? 'badge-green' : 'badge-primary'} text-xs`}>
          {isDone ? '✓ Done' : `+${lesson.points}pt`}
        </span>
      </div>
      <h3 className="font-bold text-sm text-slate-800 mb-1 group-hover:text-primary-600 transition-colors">
        {lesson.title}
      </h3>
      <p className="text-xs text-slate-500 mb-3 leading-relaxed line-clamp-2">{lesson.desc}</p>
      <div className="flex items-center justify-between">
        <div className="flex gap-1 flex-wrap">
          {lesson.tags.slice(0, 2).map(t => (
            <span key={t} className="badge badge-blue text-[10px]">{t}</span>
          ))}
        </div>
        <span className="text-[10px] text-slate-400">⏱ {lesson.duration}m</span>
      </div>
    </div>
  )
}

export default function DashboardPage() {
  const { state, dispatch, currentStudent, speak } = useApp()
  const s = currentStudent
  if (!s) return null

  const recommended = getRecommendedLessons(s).slice(0, 3)
  const avgProgress = Math.round(Object.values(s.progress).reduce((a, b) => a + b, 0) / 4)

  const openLesson = (l) => {
    dispatch({ type: 'SET_LESSON', payload: l })
    speak(l.title + '. ' + l.desc)
  }

  const subjectColors = {
    math: 'bg-primary-500',
    reading: 'bg-emerald-500',
    science: 'bg-teal-500',
    social: 'bg-amber-500',
  }

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Hero banner */}
      <div className="rounded-2xl p-6 text-white relative overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)' }}>
        <div className="absolute inset-0 opacity-10"
          style={{ backgroundImage: 'radial-gradient(circle at 70% 50%, #fff 0%, transparent 60%)' }} />
        <div className="relative flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-black font-display mb-1">
              Hello, {s.name.split(' ')[0]}! 👋
            </h1>
            <p className="text-white/80 text-sm mb-4">
              You're on a <strong>{s.streak}-day streak</strong> 🔥 Keep going!
            </p>
            <div className="flex gap-2 flex-wrap">
              {[
                { label: `🏆 Level ${s.level}`, bg: 'bg-white/20' },
                { label: `⭐ ${s.points} Points`, bg: 'bg-white/20' },
                { label: `📚 ${s.completed.length}/${LESSONS.length} Lessons`, bg: 'bg-white/20' },
              ].map(b => (
                <span key={b.label} className={`${b.bg} px-3 py-1 rounded-full text-xs font-semibold backdrop-blur-sm`}>
                  {b.label}
                </span>
              ))}
            </div>
          </div>
          <div className="text-center hidden sm:block">
            <div className="text-5xl font-black font-display">{avgProgress}%</div>
            <div className="text-white/70 text-xs">Overall Score</div>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <StatCard icon="📚" label="Lessons Done" value={`${s.completed.length}/${LESSONS.length}`} sub="keep going!" color="text-primary-600" />
        <StatCard icon="⭐" label="Points Earned" value={s.points} sub="earn more!" color="text-amber-500" />
        <StatCard icon="🔥" label="Day Streak" value={`${s.streak}d`} sub="days in a row" color="text-red-500" />
        <StatCard icon="🏅" label="Badges" value={s.badges.length} sub="collected" color="text-emerald-600" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Recommended */}
        <div className="card p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-bold text-slate-800">🤖 AI Recommended For You</h2>
            <span className="badge badge-primary text-[10px]">Personalized</span>
          </div>
          <div className="space-y-3">
            {recommended.map(l => (
              <div key={l.id} onClick={() => openLesson(l)}
                className="flex items-center gap-3 p-3 rounded-xl hover:bg-primary-50 cursor-pointer transition-all group border border-transparent hover:border-primary-100">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center text-xl flex-shrink-0"
                  style={{ background: l.bgColor }}>
                  {l.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-bold text-slate-700 group-hover:text-primary-600 transition-colors">{l.title}</div>
                  <div className="text-xs text-slate-400 flex items-center gap-1.5 mt-0.5">
                    {l.subject}
                    <span className="text-slate-200">·</span>
                    {l.duration} min
                    <span className={`badge ${getDiffColor(l.difficulty)} ml-1 text-[10px]`}>{l.difficulty}</span>
                  </div>
                </div>
                <div className="text-xs font-bold text-primary-500">+{l.points}pt</div>
              </div>
            ))}
          </div>
        </div>

        {/* Subject progress */}
        <div className="card p-5">
          <h2 className="font-bold text-slate-800 mb-4">📊 Subject Progress</h2>
          <div className="space-y-4">
            {Object.entries(s.progress).map(([subj, val]) => (
              <div key={subj}>
                <div className="flex justify-between text-sm mb-1.5">
                  <span className="font-semibold text-slate-700">{capitalize(subj)}</span>
                  <span className="text-slate-500 font-medium">{val}%</span>
                </div>
                <ProgressBar
                  value={val}
                  color={subjectColors[subj] || 'bg-primary-500'}
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Today's plan */}
      <div>
        <SectionHeader
          title="📅 Today's Learning Plan"
          action={() => dispatch({ type: 'SET_PAGE', payload: 'lessons' })}
          actionLabel="View All →"
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {recommended.map(l => (
            <LessonCard key={l.id} lesson={l} onOpen={openLesson} isDone={s.completed.includes(l.id)} />
          ))}
        </div>
      </div>
    </div>
  )
}
