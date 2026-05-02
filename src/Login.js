import React, { useState } from 'react'
import { supabase } from './supabase'

function Login({ setMode }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleLogin(e) {
    e.preventDefault()
    setLoading(true)

    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password
    })

    if (error) {
      alert(error.message)
      setLoading(false)
      return
    }

    const user = data.user

    const { data: profile } = await supabase
      .from('profiles')
      .select('onboarding_complete')
      .eq('id', user.id)
      .single()

    setLoading(false)

    if (profile?.onboarding_complete) {
      setMode('app')
    } else {
      setMode('onboarding')
    }
  }

  return (
    <div
      style={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #0B192E, #111827)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 20,
        fontFamily: 'system-ui, sans-serif'
      }}
    >
      <div
        style={{
          width: '100%',
          maxWidth: 380,
          background: '#111827',
          padding: 32,
          borderRadius: 16,
          border: '1px solid #1F2937',
          color: 'white',
          boxShadow: '0 0 30px rgba(0,0,0,0.3)'
        }}
      >
        <h1
          style={{
            fontSize: '1.8rem',
            fontWeight: 800,
            marginBottom: 10,
            textAlign: 'center'
          }}
        >
          Welcome Back
        </h1>

        <p
          style={{
            color: '#9CA3AF',
            textAlign: 'center',
            marginBottom: 25
          }}
        >
          Log in to continue your training
        </p>

        <form
          onSubmit={handleLogin}
          style={{ display: 'flex', flexDirection: 'column', gap: 14 }}
        >
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            style={{
              padding: 12,
              borderRadius: 8,
              border: '1px solid #374151',
              background: '#0F172A',
              color: 'white'
            }}
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            style={{
              padding: 12,
              borderRadius: 8,
              border: '1px solid #374151',
              background: '#0F172A',
              color: 'white'
            }}
          />

          <button
            type="submit"
            disabled={loading}
            style={{
              background: loading ? '#9CA3AF' : '#F97316',
              padding: 12,
              borderRadius: 999,
              border: 'none',
              color: 'white',
              fontWeight: 600,
              cursor: 'pointer',
              marginTop: 10
            }}
          >
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </form>

        <button
          onClick={() => setMode('landing')}
          style={{
            marginTop: 20,
            background: 'transparent',
            border: '1px solid #4B5563',
            padding: '10px 20px',
            borderRadius: 999,
            color: '#E5E7EB',
            cursor: 'pointer',
            width: '100%'
          }}
        >
          Back to Home
        </button>
      </div>
    </div>
  )
}

export default Login
