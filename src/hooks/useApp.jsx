import React, { createContext, useContext, useReducer, useCallback } from 'react'
import { STUDENTS, TEACHERS } from '../data/mockData'

const AppContext = createContext(null)

const initialState = {
  user: null,
  role: null, // 'student' | 'teacher'
  students: JSON.parse(JSON.stringify(STUDENTS)), // mutable copy
  a11y: { contrast: false, fontSize: 'normal', tts: false },
  notification: null,
  page: 'dashboard',
  activeLesson: null,
}

function reducer(state, action) {
  switch (action.type) {
    case 'LOGIN':
      return { ...state, user: action.payload.user, role: action.payload.role,
        page: action.payload.role === 'teacher' ? 'admin-dashboard' : 'dashboard' }
    case 'LOGOUT':
      return { ...initialState, students: state.students }
    case 'SET_PAGE':
      return { ...state, page: action.payload, activeLesson: null }
    case 'SET_LESSON':
      return { ...state, activeLesson: action.payload, page: 'lessons' }
    case 'COMPLETE_LESSON': {
      const sid = state.user.id
      const students = state.students.map(s => {
        if (s.id !== sid) return s
        if (s.completed.includes(action.lessonId)) return s
        const updated = {
          ...s,
          completed: [...s.completed, action.lessonId],
          points: s.points + action.points,
        }
        updated.progress = { ...s.progress }
        updated.progress[action.subject] = Math.min(100, s.progress[action.subject] + 6)
        return updated
      })
      const newUser = students.find(s => s.id === sid) || state.user
      return { ...state, students, user: newUser, activeLesson: null, page: 'lessons' }
    }
    case 'UPDATE_PREFS': {
      const students = state.students.map(s =>
        s.id === state.user.id ? { ...s, ...action.payload } : s
      )
      const newUser = { ...state.user, ...action.payload }
      return { ...state, students, user: newUser }
    }
    case 'SET_A11Y':
      return { ...state, a11y: { ...state.a11y, ...action.payload } }
    case 'NOTIFY':
      return { ...state, notification: action.payload }
    case 'CLEAR_NOTIFY':
      return { ...state, notification: null }
    default:
      return state
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState)

  const login = useCallback((email, password, roleHint) => {
    const teacher = TEACHERS.find(t => t.email === email)
    if (teacher && teacher.password === password) {
      dispatch({ type: 'LOGIN', payload: { user: teacher, role: 'teacher' } })
      return true
    }
    const student = state.students.find(s => s.email === email && s.password === password)
    if (student) {
      dispatch({ type: 'LOGIN', payload: { user: student, role: 'student' } })
      return true
    }
    // demo fallback
    if (roleHint === 'teacher') {
      dispatch({ type: 'LOGIN', payload: { user: TEACHERS[0], role: 'teacher' } })
      return true
    }
    const s = state.students[0]
    dispatch({ type: 'LOGIN', payload: { user: s, role: 'student' } })
    return true
  }, [state.students])

  const signup = useCallback((data) => {
    const newStudent = {
      id: Date.now(),
      name: data.name, email: data.email, password: data.password,
      avatar: data.name.split(' ').map(x => x[0]).join('').toUpperCase().slice(0, 2),
      color: '#6366f1', grade: 7,
      disability: data.disability, speed: data.speed, style: data.style,
      points: 0, level: 1, streak: 0,
      progress: { math: 0, reading: 0, science: 0, social: 0 },
      completed: [], badges: [],
      weeklyActivity: [0, 0, 0, 0, 0, 0, 0],
      monthlyProgress: [0, 0, 0, 0],
    }
    dispatch({ type: 'LOGIN', payload: { user: newStudent, role: 'student' } })
    // also add to students array via UPDATE_PREFS-like, for teacher view
  }, [])

  const notify = useCallback((msg, duration = 2800) => {
    dispatch({ type: 'NOTIFY', payload: msg })
    setTimeout(() => dispatch({ type: 'CLEAR_NOTIFY' }), duration)
  }, [])

  const speak = useCallback((text) => {
    if (state.a11y.tts && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel()
      const u = new SpeechSynthesisUtterance(text)
      u.rate = 0.9; u.pitch = 1.05
      window.speechSynthesis.speak(u)
    }
  }, [state.a11y.tts])

  const currentStudent = state.role === 'student'
    ? state.students.find(s => s.id === state.user?.id) || state.user
    : null

  return (
    <AppContext.Provider value={{ state, dispatch, login, signup, notify, speak, currentStudent }}>
      {children}
    </AppContext.Provider>
  )
}

export const useApp = () => useContext(AppContext)
