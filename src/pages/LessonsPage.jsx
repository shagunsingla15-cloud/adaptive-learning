import React from 'react'
import { useApp } from '../hooks/useApp'
import { LESSONS, QUIZZES, getRecommendedLessons, getDiffColor, capitalize, subjectKey } from '../data/mockData'
import { ProgressBar } from '../components/UI'

function LessonCard({ lesson, isDone, onClick }) {
  return (
    <div onClick={onClick}
      className="card p-4 cursor-pointer hover:border-primary-200 hover:shadow-lg transition-all duration-200 group">
      <div className="flex items-start justify-between mb-3">
        <div className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl"
          style={{ background: lesson.bgColor }}>{lesson.icon}</div>
        {isDone
          ? <span className="badge badge-green">✓ Done</span>
          : <span className="badge badge-primary">+{lesson.points}pt</span>}
      </div>
      <h3 className="font-bold text-sm text-slate-800 group-hover:text-primary-600 transition-colors mb-1">{lesson.title}</h3>
      <p className="text-xs text-slate-500 mb-3 leading-relaxed line-clamp-2">{lesson.desc}</p>
      <div className="flex items-center justify-between text-xs text-slate-400">
        <div className="flex gap-1">
          {lesson.tags.slice(0, 2).map(t => (
            <span key={t} className="badge badge-blue text-[10px]">{t}</span>
          ))}
        </div>
        <span>⏱ {lesson.duration}m</span>
      </div>
    </div>
  )
}

export function LessonViewer() {
  const { state, dispatch, currentStudent, notify, speak } = useApp()
  const l = state.activeLesson
  if (!l) return null
  const s = currentStudent
  const isDone = s.completed.includes(l.id)
  const hasQuiz = QUIZZES.find(q => q.lessonId === l.id)

  const complete = () => {
    dispatch({ type: 'COMPLETE_LESSON', lessonId: l.id, points: l.points, subject: subjectKey(l.subject) })
    notify(`🎉 Lesson complete! +${l.points} points!`)
  }

  const startQuiz = () => {
    dispatch({ type: 'SET_PAGE', payload: 'quiz' })
    // pass lesson context via sessionStorage for quiz
    sessionStorage.setItem('quizLesson', l.id)
  }

  return (
    <div className="animate-slide-up max-w-3xl mx-auto">
      <button onClick={() => dispatch({ type: 'SET_LESSON', payload: null })}
        className="btn-ghost mb-5 text-sm">
        ← Back to Lessons
      </button>

      <div className="card p-6">
        {/* Header */}
        <div className="flex items-start gap-4 mb-5">
          <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-3xl flex-shrink-0"
            style={{ background: l.bgColor }}>{l.icon}</div>
          <div className="flex-1">
            <h1 className="text-xl font-black text-slate-900 font-display mb-2">{l.title}</h1>
            <div className="flex flex-wrap gap-2">
              <span className="badge badge-primary">{l.subject}</span>
              <span className={`badge ${getDiffColor(l.difficulty)}`}>{l.difficulty}</span>
              <span className="badge badge-blue">⏱ {l.duration} min</span>
              <span className="badge badge-amber">+{l.points} pts</span>
            </div>
          </div>
          <button onClick={() => speak(l.content)} className="btn-ghost text-xs flex-shrink-0">
            🔊 Read Aloud
          </button>
        </div>

        {/* Video/Visual placeholder */}
        {(l.format === 'visual' || l.format === 'interactive') && (
          <div className="rounded-2xl aspect-video flex flex-col items-center justify-center mb-5 cursor-pointer group"
            style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}
            onClick={() => notify(`▶ Playing: ${l.title}`)}>
            <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center text-white text-2xl mb-3
              group-hover:bg-white/30 transition-all border-2 border-white/40">▶</div>
            <div className="text-white font-semibold">
              {l.format === 'interactive' ? 'Interactive Lesson' : 'Visual Lesson'} — Click to Start
            </div>
            <div className="text-white/60 text-xs mt-1">{l.title}</div>
          </div>
        )}

        {/* Content */}
        <div className="prose prose-sm max-w-none mb-5">
          <div className="text-slate-700 leading-relaxed whitespace-pre-line text-sm">{l.content}</div>
        </div>

        {/* Tip box */}
        {l.tip && (
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 mb-5 flex gap-3">
            <span className="text-xl">💡</span>
            <div>
              <div className="text-xs font-bold text-amber-700 mb-1">Accessibility Tip</div>
              <div className="text-xs text-amber-800">{l.tip}</div>
            </div>
          </div>
        )}

        {/* Actions */}
        <div className="flex flex-wrap gap-3 pt-4 border-t border-slate-100">
          {isDone
            ? <span className="badge badge-green text-sm px-4 py-2">✓ Completed</span>
            : <button onClick={complete} className="btn-primary text-sm">✓ Mark Complete (+{l.points}pts)</button>}
          {hasQuiz && (
            <button onClick={startQuiz} className="btn-outline text-sm">🧠 Take Quiz</button>
          )}
          <button onClick={() => dispatch({ type: 'SET_PAGE', payload: 'tutor' })} className="btn-ghost text-sm">
            🤖 Ask AI Tutor
          </button>
        </div>
      </div>
    </div>
  )
}

export default function LessonsPage() {
  const { state, dispatch, currentStudent, speak } = useApp()
  const s = currentStudent

  if (state.activeLesson) return <LessonViewer />

  const recommended = getRecommendedLessons(s)
  const allSubjects = [...new Set(LESSONS.map(l => l.subject))]

  const openLesson = (l) => {
    dispatch({ type: 'SET_LESSON', payload: l })
    speak(l.title + '. ' + l.desc)
  }

  return (
    <div className="space-y-6 animate-fade-in">
      {/* AI badge */}
      <div className="bg-primary-50 border border-primary-200 rounded-2xl p-4 flex items-center gap-3">
        <span className="text-3xl">🤖</span>
        <div>
          <div className="font-bold text-primary-700 text-sm">AI Personalization Active</div>
          <div className="text-xs text-slate-500 mt-0.5">
            Curated for: <strong>{capitalize(s.disability)}</strong> ·{' '}
            <strong>{capitalize(s.style)} learner</strong> ·{' '}
            <strong>{capitalize(s.speed)} pace</strong>
          </div>
        </div>
      </div>

      {/* Recommended */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-bold text-slate-800 text-base">⭐ Recommended For You</h2>
          <span className="badge badge-primary text-[10px]">AI Ranked</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {recommended.slice(0, 6).map(l => (
            <LessonCard key={l.id} lesson={l} isDone={s.completed.includes(l.id)}
              onClick={() => openLesson(l)} />
          ))}
        </div>
      </div>

      {/* By subject */}
      {allSubjects.map(subject => {
        const subLessons = LESSONS.filter(l => l.subject === subject)
        return (
          <div key={subject}>
            <h2 className="font-bold text-slate-800 text-base mb-4">
              {subject === 'Math' ? '🔢' : subject === 'Reading' ? '📖' : subject === 'Science' ? '🔬' : '🌍'} {subject}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {subLessons.map(l => (
                <LessonCard key={l.id} lesson={l} isDone={s.completed.includes(l.id)}
                  onClick={() => openLesson(l)} />
              ))}
            </div>
          </div>
        )
      })}
    </div>
  )
}
