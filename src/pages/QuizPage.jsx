import React, { useState, useEffect } from 'react'
import { useApp } from '../hooks/useApp'
import { QUIZZES, LESSONS, getDiffColor } from '../data/mockData'
import { ProgressBar } from '../components/UI'

function QuizCard({ quiz, onClick }) {
  const lesson = LESSONS.find(l => l.id === quiz.lessonId)
  return (
    <div onClick={onClick}
      className="card p-5 cursor-pointer hover:border-primary-200 hover:shadow-lg transition-all group">
      <div className="text-3xl mb-3">{lesson?.icon}</div>
      <h3 className="font-bold text-sm text-slate-800 group-hover:text-primary-600 mb-1">{quiz.title}</h3>
      <p className="text-xs text-slate-500 mb-3">{quiz.questions.length} questions · Adaptive difficulty</p>
      <span className="badge badge-primary text-xs">Start Quiz →</span>
    </div>
  )
}

function QuizRunner({ quiz, onDone }) {
  const { notify } = useApp()
  const [qIdx, setQIdx] = useState(0)
  const [score, setScore] = useState(0)
  const [selected, setSelected] = useState(null)
  const [answered, setAnswered] = useState(false)

  const q = quiz.questions[qIdx]
  const pct = Math.round((qIdx / quiz.questions.length) * 100)
  const isLast = qIdx === quiz.questions.length - 1

  if (qIdx >= quiz.questions.length) {
    const finalPct = Math.round((score / quiz.questions.length) * 100)
    return (
      <div className="max-w-lg mx-auto card p-8 text-center animate-slide-up">
        <div className="text-6xl mb-4">{finalPct >= 80 ? '🏆' : finalPct >= 60 ? '🎉' : '📚'}</div>
        <h2 className="text-2xl font-black font-display mb-2">Quiz Complete!</h2>
        <div className={`text-5xl font-black font-display my-4
          ${finalPct >= 80 ? 'text-emerald-500' : finalPct >= 60 ? 'text-amber-500' : 'text-red-500'}`}>
          {finalPct}%
        </div>
        <p className="text-slate-500 text-sm mb-2">
          You got <strong>{score}</strong> out of <strong>{quiz.questions.length}</strong> correct
        </p>
        <div className="bg-slate-50 rounded-xl p-4 text-sm text-slate-600 mb-6">
          {finalPct >= 80
            ? "Excellent! You've mastered this topic. Try a harder lesson!"
            : finalPct >= 60
            ? "Good job! A bit more practice and you'll ace it."
            : "Keep practicing! Review the lesson and try again."}
        </div>
        <div className="flex gap-3 justify-center">
          <button onClick={() => { setQIdx(0); setScore(0); setSelected(null); setAnswered(false) }}
            className="btn-primary text-sm">🔄 Retry Quiz</button>
          <button onClick={onDone} className="btn-outline text-sm">← Back</button>
        </div>
      </div>
    )
  }

  const handleSelect = (i) => {
    if (answered) return
    setSelected(i)
    setAnswered(true)
    const correct = i === q.ans
    if (correct) {
      setScore(s => s + 1)
      notify('✅ Correct! Great job!')
    } else {
      notify(`❌ Not quite. Answer: ${q.opts[q.ans]}`)
    }
  }

  const next = () => {
    setQIdx(i => i + 1)
    setSelected(null)
    setAnswered(false)
  }

  const optionClass = (i) => {
    let base = 'quiz-opt border-2 rounded-xl p-4 cursor-pointer text-sm font-medium mb-2.5 flex items-center gap-3 transition-all '
    if (!answered) {
      return base + (selected === i
        ? 'border-primary-400 bg-primary-50 text-primary-700'
        : 'border-slate-200 bg-white text-slate-700 answered')
    }
    if (i === q.ans) return base + 'border-emerald-400 bg-emerald-50 text-emerald-700'
    if (selected === i && i !== q.ans) return base + 'border-red-400 bg-red-50 text-red-700'
    return base + 'border-slate-100 bg-slate-50 text-slate-400 opacity-60'
  }

  return (
    <div className="max-w-lg mx-auto animate-slide-up">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <span className="badge badge-primary">Q {qIdx + 1} of {quiz.questions.length}</span>
        <span className={`badge ${getDiffColor(q.diff)}`}>{q.diff}</span>
      </div>
      <ProgressBar value={pct} className="mb-5" />

      <div className="card p-6">
        <h2 className="text-lg font-bold text-slate-800 mb-5 leading-relaxed">{q.q}</h2>

        {q.opts.map((opt, i) => (
          <div key={i} className={optionClass(i)} onClick={() => handleSelect(i)}>
            <span className="w-7 h-7 rounded-full border-2 flex-shrink-0 flex items-center justify-center text-xs font-bold
              border-current">
              {'ABCD'[i]}
            </span>
            <span>{opt}</span>
            {answered && i === q.ans && <span className="ml-auto text-emerald-500">✓</span>}
            {answered && selected === i && i !== q.ans && <span className="ml-auto text-red-500">✗</span>}
          </div>
        ))}

        {answered && (
          <div className="mt-4 flex justify-end">
            <button onClick={next} className="btn-primary text-sm">
              {isLast ? 'See Results 🎯' : 'Next Question →'}
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

export default function QuizPage() {
  const [activeQuiz, setActiveQuiz] = useState(null)

  useEffect(() => {
    const savedLesson = sessionStorage.getItem('quizLesson')
    if (savedLesson) {
      const q = QUIZZES.find(q => q.lessonId === savedLesson)
      if (q) setActiveQuiz(q)
      sessionStorage.removeItem('quizLesson')
    }
  }, [])

  if (activeQuiz) {
    return (
      <div className="animate-fade-in">
        <button onClick={() => setActiveQuiz(null)} className="btn-ghost mb-5 text-sm">← All Quizzes</button>
        <QuizRunner quiz={activeQuiz} onDone={() => setActiveQuiz(null)} />
      </div>
    )
  }

  return (
    <div className="animate-fade-in space-y-5">
      <div className="card p-5 bg-gradient-to-r from-primary-50 to-purple-50 border-primary-100">
        <div className="flex items-start gap-3">
          <span className="text-3xl">🧠</span>
          <div>
            <h2 className="font-bold text-slate-800">Adaptive Quizzes</h2>
            <p className="text-sm text-slate-500 mt-1">
              Questions adapt to your level — starting easy, getting harder as you improve.
              Your progress is saved automatically!
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {QUIZZES.map(q => (
          <QuizCard key={q.lessonId} quiz={q} onClick={() => setActiveQuiz(q)} />
        ))}
      </div>
    </div>
  )
}
