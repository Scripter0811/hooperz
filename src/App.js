import React, { useEffect, useState } from 'react'
import './App.css'
import { supabase } from './supabase'
import Landing from './Landing'
import Login from './Login'
import Onboarding from './Onboarding'
import Dashboard from './components/Dashboard'
import Uploads from './components/Uploads'
import Lessons from './components/Lessons'
import Notes from './components/Notes'

function App() {
  const [mode, setMode] = useState('landing') // 'landing' | 'login' | 'onboarding' | 'app'
  const [page, setPage] = useState('dashboard') // 'dashboard' | 'uploads' | 'lessons' | 'notes'
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function init() {
      const {
        data: { session }
      } = await supabase.auth.getSession()

      if (!session) {
        setMode('landing')
        setLoading(false)
        return
      }

      const { data: profile } = await supabase
        .from('profiles')
        .select('onboarding_complete')
        .eq('id', session.user.id)
        .single()

      if (profile?.onboarding_complete) {
        setMode('app')
      } else {
        setMode('onboarding')
      }

      setLoading(false)
    }

    init()
  }, [])

  async function handleLogout() {
    await supabase.auth.signOut()
    setMode('landing')
    setPage('dashboard')
  }

  if (loading) {
    return <div style={{ color: 'white', padding: 30 }}>Loading...</div>
  }

  if (mode === 'landing') {
    return <Landing setMode={setMode} />
  }

  if (mode === 'login') {
    return <Login setMode={setMode} />
  }

  if (mode === 'onboarding') {
    return <Onboarding setMode={setMode} />
  }

  // mode === 'app'
  return (
    <div
      style={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #0B192E, #111827)',
        color: 'white',
        fontFamily: 'system-ui, sans-serif',
        padding: 20
      }}
    >
      {/* Top bar */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: 20
        }}
      >
        <h1 style={{ fontSize: '1.6rem', fontWeight: 800 }}>Hooperz</h1>
        <button
          onClick={handleLogout}
          style={{
            background: 'transparent',
            border: '1px solid #4B5563',
            padding: '8px 16px',
            borderRadius: 999,
            color: '#E5E7EB',
            cursor: 'pointer'
          }}
        >
          Logout
        </button>
      </div>

      {/* Nav */}
      <div
        style={{
          display: 'flex',
          gap: 10,
          marginBottom: 25
        }}
      >
        {[
          { key: 'dashboard', label: 'Dashboard' },
          { key: 'uploads', label: 'Uploads' },
          { key: 'lessons', label: 'Drills' },
          { key: 'notes', label: 'Notes' }
        ].map(tab => (
          <button
            key={tab.key}
            onClick={() => setPage(tab.key)}
            style={{
              background: page === tab.key ? '#F97316' : '#1F2937',
              border: page === tab.key ? 'none' : '1px solid #374151',
              padding: '8px 16px',
              borderRadius: 999,
              color: 'white',
              cursor: 'pointer',
              fontWeight: 600
            }}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Page content */}
      {page === 'dashboard' && <Dashboard />}
      {page === 'uploads' && <Uploads />}
      {page === 'lessons' && <Lessons />}
      {page === 'notes' && <Notes />}
    </div>
  )
}

export default App
