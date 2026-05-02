import React, { useEffect, useState } from 'react'
import { supabase } from '../supabase'

function Dashboard() {
  const [profile, setProfile] = useState(null)

  useEffect(() => {
    async function loadProfile() {
      const {
        data: { user }
      } = await supabase.auth.getUser()

      const { data } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', user.id)
        .single()

      setProfile(data)
    }

    loadProfile()
  }, [])

  return (
    <div>
      <h1 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: 10 }}>
        {profile ? `Welcome back, ${profile.name}` : 'Welcome back'}
      </h1>
      <p style={{ color: '#9CA3AF', marginBottom: 20 }}>
        Locked in. Ready to work.
      </p>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
          gap: 16,
          marginBottom: 30
        }}
      >
        <div
          style={{
            background: '#111827',
            padding: 16,
            borderRadius: 12,
            border: '1px solid #1F2937'
          }}
        >
          <div style={{ color: '#9CA3AF', marginBottom: 4 }}>Position</div>
          <div style={{ fontSize: '1.2rem', fontWeight: 700 }}>
            {profile?.position || '-'}
          </div>
        </div>
        <div
          style={{
            background: '#111827',
            padding: 16,
            borderRadius: 12,
            border: '1px solid #1F2937'
          }}
        >
          <div style={{ color: '#9CA3AF', marginBottom: 4 }}>Height</div>
          <div style={{ fontSize: '1.2rem', fontWeight: 700 }}>
            {profile?.height || '-'}
          </div>
        </div>
        <div
          style={{
            background: '#111827',
            padding: 16,
            borderRadius: 12,
            border: '1px solid #1F2937'
          }}
        >
          <div style={{ color: '#9CA3AF', marginBottom: 4 }}>Weight</div>
          <div style={{ fontSize: '1.2rem', fontWeight: 700 }}>
            {profile?.weight || '-'}
          </div>
        </div>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1.2fr 1fr',
          gap: 20
        }}
      >
        <div
          style={{
            background: '#111827',
            padding: 16,
            borderRadius: 12,
            border: '1px solid #1F2937'
          }}
        >
          <h2 style={{ fontSize: '1.2rem', marginBottom: 8 }}>Latest Updates</h2>
          <ul style={{ color: '#D1D5DB', lineHeight: 1.6 }}>
            <li>New shooting workout added</li>
            <li>Your last clip was reviewed</li>
            <li>Weekly focus: Shot creation</li>
          </ul>
        </div>

        <div
          style={{
            background: '#111827',
            padding: 16,
            borderRadius: 12,
            border: '1px solid #1F2937'
          }}
        >
          <h2 style={{ fontSize: '1.2rem', marginBottom: 8 }}>Today’s Focus</h2>
          <p style={{ color: '#D1D5DB' }}>
            Ball‑handling and shot creation out of pick‑and‑roll.
          </p>
        </div>
      </div>
    </div>
  )
}

export default Dashboard
