import React, { useState } from 'react'
import { useApp } from '../hooks/useApp'

export default function AuthPage() {
  const { login, signup, notify } = useApp()
  const [mode, setMode] = useState('login') // 'login' | 'signup'
  const [role, setRole] = useState('student')
  const [form, setForm] = useState({
    name: '', email: '', password: '',
    disability: 'dyslexia', speed: 'medium', style: 'visual',
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))

  const handleLogin = async () => {
    setLoading(true); setError('')
    await new Promise(r => setTimeout(r, 600))
    login(form.email, form.password, role)
    notify('Welcome back! 👋')
    setLoading(false)
  }

  const handleSignup = async () => {
    if (!form.name.trim()) { setError('Please enter your name'); return }
    setLoading(true); setError('')
    await new Promise(r => setTimeout(r, 600))
    signup(form)
    notify('Account created! Let\'s start learning 🎉')
    setLoading(false)
  }

  const demoLogins = [
    { label: 'Aisha (Dyslexia)', email: 'aisha@learn.edu', role: 'student' },
    { label: 'Ravi (ADHD)', email: 'ravi@learn.edu', role: 'student' },
    { label: 'Priya (Visual Imp.)', email: 'priya@learn.edu', role: 'student' },
    { label: 'Dr. Meera (Teacher)', email: 'teacher@learn.edu', role: 'teacher' },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-purple-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-500 rounded-2xl shadow-lg mb-4">
            <span className="text-3xl">🎓</span>
          </div>
          <h1 className="text-3xl font-black text-slate-900 font-display">AdaptLearn</h1>
          <p className="text-slate-500 mt-1 text-sm">Personalized learning for every mind</p>
        </div>

        <div className="card p-8 shadow-xl">
          {/* Tabs */}
          <div className="flex bg-slate-100 rounded-xl p-1 mb-6 gap-1">
            {['login', 'signup'].map(m => (
              <button key={m} onClick={() => { setMode(m); setError('') }}
                className={`flex-1 py-2 rounded-lg text-sm font-semibold transition-all
                  ${mode === m ? 'bg-white text-primary-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}>
                {m === 'login' ? 'Sign In' : 'Sign Up'}
              </button>
            ))}
          </div>

          {mode === 'login' ? (
            <>
              {/* Role selector */}
              <div className="grid grid-cols-2 gap-3 mb-5">
                {[
                  { id: 'student', icon: '🎒', label: 'Student' },
                  { id: 'teacher', icon: '👩‍🏫', label: 'Teacher' },
                ].map(r => (
                  <button key={r.id} onClick={() => setRole(r.id)}
                    className={`flex flex-col items-center gap-2 p-3 rounded-xl border-2 transition-all
                      ${role === r.id
                        ? 'border-primary-400 bg-primary-50 text-primary-700'
                        : 'border-slate-200 hover:border-primary-200 text-slate-600'}`}>
                    <span className="text-2xl">{r.icon}</span>
                    <span className="text-xs font-bold">{r.label}</span>
                  </button>
                ))}
              </div>
              <div className="space-y-4">
                <div>
                  <label className="text-xs font-semibold text-slate-500 block mb-1.5">Email</label>
                  <input className="input" placeholder={role === 'teacher' ? 'teacher@learn.edu' : 'aisha@learn.edu'}
                    value={form.email} onChange={e => set('email', e.target.value)} />
                </div>
                <div>
                  <label className="text-xs font-semibold text-slate-500 block mb-1.5">Password</label>
                  <input className="input" type="password" placeholder="••••••••"
                    value={form.password} onChange={e => set('password', e.target.value)}
                    onKeyDown={e => e.key === 'Enter' && handleLogin()} />
                </div>
                <p className="text-xs text-slate-400 text-center">
                  Demo passwords: <code className="bg-slate-100 px-1 rounded">password123</code> (students) · <code className="bg-slate-100 px-1 rounded">teacher123</code>
                </p>
                <button onClick={handleLogin} disabled={loading}
                  className="btn-primary w-full justify-center py-3 text-sm">
                  {loading ? <span className="animate-spin inline-block w-4 h-4 border-2 border-white/30 border-t-white rounded-full" /> : 'Sign In →'}
                </button>
              </div>

              {/* Quick demo */}
              <div className="mt-5">
                <p className="text-xs text-slate-400 text-center mb-3">Quick demo login:</p>
                <div className="grid grid-cols-2 gap-2">
                  {demoLogins.map(d => (
                    <button key={d.email} onClick={() => { set('email', d.email); set('password', d.role === 'teacher' ? 'teacher123' : 'password123'); setRole(d.role) }}
                      className="text-xs px-3 py-2 border border-slate-200 rounded-xl hover:border-primary-300 hover:bg-primary-50 text-slate-600 transition-all">
                      {d.label}
                    </button>
                  ))}
                </div>
              </div>
            </>
          ) : (
            <>
              <div className="space-y-4">
                {[
                  { label: 'Full Name', key: 'name', type: 'text', ph: 'Your full name' },
                  { label: 'Email', key: 'email', type: 'email', ph: 'your@email.com' },
                  { label: 'Password', key: 'password', type: 'password', ph: 'Create password' },
                ].map(f => (
                  <div key={f.key}>
                    <label className="text-xs font-semibold text-slate-500 block mb-1.5">{f.label}</label>
                    <input className="input" type={f.type} placeholder={f.ph}
                      value={form[f.key]} onChange={e => set(f.key, e.target.value)} />
                  </div>
                ))}
                <div>
                  <label className="text-xs font-semibold text-slate-500 block mb-1.5">Disability / Special Need</label>
                  <select className="select" value={form.disability} onChange={e => set('disability', e.target.value)}>
                    {[['dyslexia','Dyslexia'],['ADHD','ADHD'],['visual_impairment','Visual Impairment'],
                      ['hearing_impairment','Hearing Impairment'],['autism','Autism Spectrum'],['none','None / Prefer not to say']
                    ].map(([v,l]) => <option key={v} value={v}>{l}</option>)}
                  </select>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs font-semibold text-slate-500 block mb-1.5">Learning Speed</label>
                    <select className="select" value={form.speed} onChange={e => set('speed', e.target.value)}>
                      <option value="slow">Slow & Steady</option>
                      <option value="medium">Medium</option>
                      <option value="fast">Fast Paced</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-slate-500 block mb-1.5">Learning Style</label>
                    <select className="select" value={form.style} onChange={e => set('style', e.target.value)}>
                      <option value="visual">Visual</option>
                      <option value="audio">Audio</option>
                      <option value="text">Text</option>
                      <option value="interactive">Interactive</option>
                    </select>
                  </div>
                </div>
                {error && <p className="text-xs text-red-500 font-medium">{error}</p>}
                <button onClick={handleSignup} disabled={loading}
                  className="btn-primary w-full justify-center py-3 text-sm">
                  {loading
                    ? <span className="animate-spin inline-block w-4 h-4 border-2 border-white/30 border-t-white rounded-full" />
                    : 'Create Account 🚀'}
                </button>
              </div>
            </>
          )}
        </div>

        <p className="text-center text-xs text-slate-400 mt-6">
          Designed for accessibility · Every mind matters 💙
        </p>
      </div>
    </div>
  )
}
