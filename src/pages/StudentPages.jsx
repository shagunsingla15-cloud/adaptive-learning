import React, { useState, useRef, useEffect } from 'react'
import { useApp } from '../hooks/useApp'
import { BADGES, getAIReply, capitalize } from '../data/mockData'
import { LineChart, Line, ResponsiveContainer, Tooltip } from 'recharts'
import { ProgressBar } from '../components/UI'

// ─── Achievements ────────────────────────────────────────────────────────────
export function AchievementsPage() {
  const { currentStudent } = useApp()
  const s = currentStudent
  if (!s) return null

  const milestones = [
    { label: 'Complete 5 lessons', target: 5, current: s.completed.length, icon: '📚' },
    { label: 'Reach 1000 points', target: 1000, current: s.points, icon: '⭐' },
    { label: '14-day streak', target: 14, current: s.streak, icon: '🔥' },
    { label: 'Earn 8 badges', target: 8, current: s.badges.length, icon: '🏅' },
  ]

  const pointsHistory = s.monthlyProgress.map((score, i) => ({
    week: `W${i + 1}`,
    points: Math.round(s.points * (score / 100)),
  }))

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Hero */}
      <div className="rounded-2xl p-6 text-white"
        style={{ background: 'linear-gradient(135deg, #f59e0b, #d97706)' }}>
        <div className="flex items-center gap-4">
          <span className="text-5xl">🏆</span>
          <div>
            <h1 className="text-2xl font-black font-display">{s.badges.length} Badges Earned!</h1>
            <p className="text-white/80 text-sm mt-1">Keep learning to unlock more achievements</p>
            <span className="inline-block mt-2 bg-white/20 text-sm font-semibold px-3 py-1 rounded-full">
              ⭐ {s.points} Total Points
            </span>
          </div>
        </div>
      </div>

      {/* Badges grid */}
      <div className="card p-5">
        <h2 className="font-bold text-slate-800 mb-4">🏅 Your Badges</h2>
        <div className="grid grid-cols-3 sm:grid-cols-5 gap-3">
          {Object.entries(BADGES).map(([key, b]) => {
            const earned = s.badges.includes(key)
            return (
              <div key={key} title={b.desc}
                className={`flex flex-col items-center gap-2 p-3 rounded-xl border text-center transition-all
                  ${earned
                    ? 'border-amber-200 bg-amber-50 hover:shadow-md cursor-pointer'
                    : 'border-slate-100 bg-slate-50 opacity-40 grayscale'}`}>
                <span className="text-3xl">{b.icon}</span>
                <span className="text-[10px] font-bold text-slate-700 leading-tight">{b.name}</span>
                {earned && <span className="text-[9px] text-amber-600 font-medium">Earned ✓</span>}
              </div>
            )
          })}
        </div>
      </div>

      {/* Milestones */}
      <div className="card p-5">
        <h2 className="font-bold text-slate-800 mb-4">🎯 Next Milestones</h2>
        <div className="space-y-4">
          {milestones.map(m => {
            const pct = Math.min(100, Math.round((m.current / m.target) * 100))
            return (
              <div key={m.label}>
                <div className="flex justify-between text-sm mb-1.5">
                  <span>{m.icon} {m.label}</span>
                  <span className="text-slate-500 font-medium">{Math.min(m.current, m.target)}/{m.target}</span>
                </div>
                <ProgressBar value={pct} color="bg-emerald-500" />
              </div>
            )
          })}
        </div>
      </div>

      {/* Points trend */}
      <div className="card p-5">
        <h2 className="font-bold text-slate-800 mb-4">📈 Points Growth</h2>
        <ResponsiveContainer width="100%" height={140}>
          <LineChart data={pointsHistory}>
            <Tooltip contentStyle={{ fontSize: 11, borderRadius: 8 }} />
            <Line type="monotone" dataKey="points" stroke="#f59e0b" strokeWidth={2.5}
              dot={{ fill: '#f59e0b', r: 4 }} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}

// ─── AI Tutor ─────────────────────────────────────────────────────────────────
export function TutorPage() {
  const { notify, speak } = useApp()
  const [messages, setMessages] = useState([
    { role: 'bot', text: "Hi! I'm your AI tutor 🤖 Ask me anything about your lessons, and I'll help you learn better. What topic are you working on?" }
  ])
  const [input, setInput] = useState('')
  const [typing, setTyping] = useState(false)
  const endRef = useRef(null)

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, typing])

  const send = async (msg) => {
    const text = (msg || input).trim()
    if (!text) return
    setInput('')
    setMessages(m => [...m, { role: 'user', text }])
    setTyping(true)
    await new Promise(r => setTimeout(r, 800 + Math.random() * 600))
    const reply = getAIReply(text)
    setMessages(m => [...m, { role: 'bot', text: reply }])
    setTyping(false)
    speak(reply)
  }

  const quickPrompts = [
    'How can I improve my math?',
    'Explain fractions simply',
    'Tips for better reading',
    'What is the solar system?',
    'I need help understanding science',
  ]

  const startSTT = () => {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition
    if (!SR) { notify('Voice not supported in this browser'); return }
    const rec = new SR()
    rec.lang = 'en-US'
    rec.onresult = (e) => setInput(e.results[0][0].transcript)
    rec.start()
    notify('🎤 Listening...')
  }

  return (
    <div className="animate-fade-in grid grid-cols-1 lg:grid-cols-3 gap-5 h-full">
      {/* Chat */}
      <div className="lg:col-span-2 card flex flex-col" style={{ height: '520px' }}>
        {/* Header */}
        <div className="p-4 border-b border-slate-100 flex items-center gap-3">
          <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center text-xl">🤖</div>
          <div>
            <div className="font-bold text-sm text-slate-800">AI Tutor</div>
            <div className="text-xs text-emerald-500 font-medium">● Online & ready</div>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {messages.map((m, i) => (
            <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[80%] px-4 py-2.5 text-sm leading-relaxed
                ${m.role === 'bot'
                  ? 'bg-slate-100 text-slate-800 chat-bot'
                  : 'bg-primary-500 text-white chat-user'}`}
                style={{ borderRadius: m.role === 'bot' ? '4px 16px 16px 16px' : '16px 4px 16px 16px' }}>
                {m.text}
              </div>
            </div>
          ))}
          {typing && (
            <div className="flex justify-start">
              <div className="bg-slate-100 px-4 py-3 text-slate-500 text-sm"
                style={{ borderRadius: '4px 16px 16px 16px' }}>
                <span className="inline-flex gap-1">
                  <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                  <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                  <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                </span>
              </div>
            </div>
          )}
          <div ref={endRef} />
        </div>

        {/* Input */}
        <div className="p-3 border-t border-slate-100 flex gap-2">
          <input
            id="chat-input"
            className="input flex-1 text-sm"
            placeholder="Ask me anything about your lessons..."
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && send()}
          />
          <button onClick={startSTT} className="btn-ghost px-3" title="Voice input">🎤</button>
          <button onClick={() => send()} disabled={!input.trim() || typing}
            className="btn-primary px-4 text-sm">Send</button>
        </div>
      </div>

      {/* Sidebar */}
      <div className="space-y-4">
        <div className="card p-4">
          <h3 className="font-bold text-sm text-slate-800 mb-3">💡 Quick Questions</h3>
          <div className="space-y-2">
            {quickPrompts.map(q => (
              <button key={q} onClick={() => send(q)}
                className="w-full text-left text-xs px-3 py-2.5 border border-slate-200 rounded-xl
                  hover:border-primary-300 hover:bg-primary-50 text-slate-600 transition-all">
                {q}
              </button>
            ))}
          </div>
        </div>
        <div className="card p-4">
          <h3 className="font-bold text-sm text-slate-800 mb-3">📚 Topics I Cover</h3>
          <div className="flex flex-wrap gap-1.5">
            {['Math', 'Reading', 'Science', 'Geography', 'Fractions', 'Planets', 'Writing', 'Algebra'].map(t => (
              <span key={t} className="badge badge-primary text-[10px]">{t}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

// ─── Profile ────────────────────────────────────────────────────────────────
export function ProfilePage() {
  const { state, dispatch, currentStudent, notify } = useApp()
  const s = currentStudent
  if (!s) return null

  const [prefs, setPrefs] = useState({
    disability: s.disability,
    speed: s.speed,
    style: s.style,
  })

  const save = () => {
    dispatch({ type: 'UPDATE_PREFS', payload: prefs })
    notify('Profile updated! AI will re-personalize your lessons 🤖')
  }

  const disabilityLabels = {
    dyslexia: 'Dyslexia', ADHD: 'ADHD', visual_impairment: 'Visual Impairment',
    hearing_impairment: 'Hearing Impairment', autism: 'Autism Spectrum', none: 'None',
  }

  const profileRows = [
    { label: 'Learning Style', val: capitalize(s.style), icon: '🎨' },
    { label: 'Learning Speed', val: capitalize(s.speed), icon: '⚡' },
    { label: 'Special Need', val: disabilityLabels[s.disability] || s.disability, icon: '🌟' },
    { label: 'Badges Earned', val: `${s.badges.length} badges`, icon: '🏅' },
    { label: 'Lessons Done', val: `${s.completed.length} completed`, icon: '📚' },
    { label: 'Day Streak', val: `${s.streak} days`, icon: '🔥' },
  ]

  return (
    <div className="animate-fade-in grid grid-cols-1 lg:grid-cols-2 gap-5 items-start">
      {/* Profile card */}
      <div className="card p-6">
        <div className="text-center mb-5 pb-5 border-b border-slate-100">
          <div className="w-16 h-16 rounded-full flex items-center justify-center text-2xl font-black mx-auto mb-3"
            style={{ background: `${s.color}20`, color: s.color }}>
            {s.avatar}
          </div>
          <h2 className="text-xl font-black font-display text-slate-900">{s.name}</h2>
          <p className="text-sm text-slate-400 mt-1">{s.email}</p>
          <div className="flex gap-2 justify-center mt-3">
            <span className="badge badge-primary">Level {s.level}</span>
            <span className="badge badge-amber">⭐ {s.points} pts</span>
            <span className="badge badge-green">Grade {s.grade}</span>
          </div>
        </div>
        <div className="space-y-0">
          {profileRows.map(r => (
            <div key={r.label} className="flex items-center gap-3 py-2.5 border-b border-slate-50 last:border-0">
              <span className="text-lg w-7 text-center">{r.icon}</span>
              <span className="text-sm text-slate-500 flex-1">{r.label}</span>
              <span className="text-sm font-semibold text-slate-700">{r.val}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        {/* AI Prefs */}
        <div className="card p-5">
          <h3 className="font-bold text-slate-800 mb-4">🤖 AI Learning Preferences</h3>
          <div className="space-y-3">
            <div>
              <label className="text-xs font-semibold text-slate-500 block mb-1.5">Learning Style</label>
              <select className="select" value={prefs.style} onChange={e => setPrefs(p => ({ ...p, style: e.target.value }))}>
                {['visual', 'audio', 'text', 'interactive'].map(v => (
                  <option key={v} value={v}>{capitalize(v)}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="text-xs font-semibold text-slate-500 block mb-1.5">Learning Speed</label>
              <select className="select" value={prefs.speed} onChange={e => setPrefs(p => ({ ...p, speed: e.target.value }))}>
                <option value="slow">Slow & Steady</option>
                <option value="medium">Medium</option>
                <option value="fast">Fast Paced</option>
              </select>
            </div>
            <div>
              <label className="text-xs font-semibold text-slate-500 block mb-1.5">Special Need / Disability</label>
              <select className="select" value={prefs.disability} onChange={e => setPrefs(p => ({ ...p, disability: e.target.value }))}>
                {Object.entries(disabilityLabels).map(([k, v]) => (
                  <option key={k} value={k}>{v}</option>
                ))}
              </select>
            </div>
            <button onClick={save} className="btn-primary text-sm mt-1">Save Changes ✓</button>
          </div>
        </div>

        {/* Notifications */}
        <div className="card p-5">
          <h3 className="font-bold text-slate-800 mb-3">🔔 Notifications</h3>
          <div className="space-y-0">
            {['Daily lesson reminders', 'Quiz score updates', 'Badge earned alerts', 'Streak reminders'].map(n => (
              <div key={n} className="flex items-center justify-between py-3 border-b border-slate-50 last:border-0">
                <span className="text-sm text-slate-600">{n}</span>
                <div className="w-10 h-5 bg-primary-500 rounded-full relative cursor-pointer">
                  <div className="w-4 h-4 bg-white rounded-full absolute top-0.5 right-0.5 shadow-sm" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
