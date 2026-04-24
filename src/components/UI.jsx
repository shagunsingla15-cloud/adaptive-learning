import React, { useEffect } from 'react'
import { useApp } from '../hooks/useApp'

// ── Notification Toast ──────────────────────────────────────────────────────
export function Notification() {
  const { state } = useApp()
  if (!state.notification) return null
  return (
    <div className="fixed bottom-6 right-6 z-50 animate-slide-up">
      <div className="bg-slate-900 text-white text-sm font-medium px-4 py-3 rounded-2xl shadow-xl max-w-xs">
        {state.notification}
      </div>
    </div>
  )
}

// ── Accessibility Bar ───────────────────────────────────────────────────────
export function A11yBar() {
  const { state, dispatch, notify } = useApp()
  const a = state.a11y

  const toggleContrast = () => {
    const next = !a.contrast
    dispatch({ type: 'SET_A11Y', payload: { contrast: next } })
    document.getElementById('root').className = next ? 'hc' : ''
  }

  const cycleFontSize = () => {
    const order = ['normal', 'lg', 'xl']
    const next = order[(order.indexOf(a.fontSize) + 1) % 3]
    dispatch({ type: 'SET_A11Y', payload: { fontSize: next } })
    const root = document.getElementById('root')
    root.classList.remove('fs-lg', 'fs-xl')
    if (next !== 'normal') root.classList.add(`fs-${next}`)
    notify(`Font size: ${next === 'normal' ? 'Default' : next === 'lg' ? 'Large' : 'Extra Large'}`)
  }

  const toggleTTS = () => {
    const next = !a.tts
    dispatch({ type: 'SET_A11Y', payload: { tts: next } })
    notify(next ? '🔊 Text-to-speech ON' : '🔇 Text-to-speech OFF')
  }

  const startSTT = () => {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition
    if (!SR) { notify('Voice input not supported in this browser'); return }
    const rec = new SR()
    rec.lang = 'en-US'
    rec.onresult = (e) => {
      const text = e.results[0][0].transcript
      const ci = document.getElementById('chat-input')
      if (ci) { ci.value = text; ci.focus() }
      notify(`🎤 Heard: "${text}"`)
    }
    rec.onerror = () => notify('Microphone access denied')
    rec.start()
    notify('🎤 Listening...')
  }

  const A11yBtn = ({ active, onClick, children, title }) => (
    <button
      onClick={onClick}
      title={title}
      className={`flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-medium transition-all border
        ${active
          ? 'bg-primary-500 text-white border-primary-500'
          : 'bg-white text-slate-500 border-slate-200 hover:border-primary-300 hover:text-primary-600'}`}
    >
      {children}
    </button>
  )

  return (
    <div className="bg-white border-b border-slate-100 px-6 py-2 flex items-center gap-2 flex-wrap">
      <span className="text-xs font-semibold text-slate-400 uppercase tracking-wide mr-1">Accessibility</span>
      <A11yBtn active={a.contrast} onClick={toggleContrast} title="Toggle high contrast">🌓 Contrast</A11yBtn>
      <A11yBtn active={a.fontSize !== 'normal'} onClick={cycleFontSize} title="Cycle font size">
        🔤 Font {a.fontSize === 'lg' ? '(L)' : a.fontSize === 'xl' ? '(XL)' : ''}
      </A11yBtn>
      <A11yBtn active={a.tts} onClick={toggleTTS} title="Text to speech">
        🔊 TTS {a.tts ? 'ON' : 'OFF'}
      </A11yBtn>
      <A11yBtn active={false} onClick={startSTT} title="Voice input">🎤 Voice</A11yBtn>
    </div>
  )
}

// ── Progress Bar ────────────────────────────────────────────────────────────
export function ProgressBar({ value, color = 'bg-primary-500', className = '' }) {
  return (
    <div className={`progress-track ${className}`}>
      <div className={`progress-fill ${color}`} style={{ width: `${Math.min(100, value)}%` }} />
    </div>
  )
}

// ── Avatar ──────────────────────────────────────────────────────────────────
export function Avatar({ initials, color = '#6366f1', size = 'md' }) {
  const sizes = { sm: 'w-8 h-8 text-xs', md: 'w-10 h-10 text-sm', lg: 'w-14 h-14 text-lg' }
  return (
    <div
      className={`${sizes[size]} rounded-full flex items-center justify-center font-bold flex-shrink-0`}
      style={{ background: `${color}20`, color }}
    >
      {initials}
    </div>
  )
}

// ── Empty State ─────────────────────────────────────────────────────────────
export function EmptyState({ icon = '📭', title, sub }) {
  return (
    <div className="text-center py-14">
      <div className="text-5xl mb-3">{icon}</div>
      <div className="font-semibold text-slate-600 mb-1">{title}</div>
      {sub && <div className="text-sm text-slate-400">{sub}</div>}
    </div>
  )
}

// ── Section Header ──────────────────────────────────────────────────────────
export function SectionHeader({ title, action, actionLabel }) {
  return (
    <div className="flex items-center justify-between mb-4">
      <h2 className="text-base font-bold text-slate-800">{title}</h2>
      {action && (
        <button onClick={action} className="text-sm text-primary-600 font-semibold hover:underline">
          {actionLabel}
        </button>
      )}
    </div>
  )
}

// ── Stat Card ───────────────────────────────────────────────────────────────
export function StatCard({ icon, label, value, sub, color = 'text-primary-600' }) {
  return (
    <div className="stat-card">
      <div className="text-2xl mb-2">{icon}</div>
      <div className={`text-2xl font-black ${color} font-display`}>{value}</div>
      <div className="text-xs text-slate-400 mt-0.5 font-medium">{label}</div>
      {sub && <div className="text-xs text-slate-500 mt-1">{sub}</div>}
    </div>
  )
}
