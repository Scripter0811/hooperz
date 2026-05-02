import React, { useState } from 'react'
import { supabase } from './supabase'

function Onboarding({ setMode }) {
  const [formData, setFormData] = useState({
    name: '',
    birthdate: '',
    position: '',
    height: '',
    weight: ''
  })
  const [saving, setSaving] = useState(false)

  function updateField(field, value) {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  async function finishOnboarding() {
    setSaving(true)

    const {
      data: { user }
    } = await supabase.auth.getUser()

    await supabase
      .from('profiles')
      .update({
        name: formData.name,
        birthdate: formData.birthdate,
        position: formData.position,
        height: formData.height,
        weight: formData.weight,
        onboarding_complete: true
      })
      .eq('id', user.id)

    setSaving(false)
    setMode('app')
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
        fontFamily: 'system-ui, sans-serif',
        color: 'white'
      }}
    >
      <div
        style={{
          width: '100%',
          maxWidth: 420,
          background: '#111827',
          padding: 28,
          borderRadius: 16,
          border: '1px solid #1F2937'
        }}
      >
        <h1 style={{ fontSize: '1.6rem', fontWeight: 800, marginBottom: 10 }}>
          Player Onboarding
        </h1>
        <p style={{ color: '#9CA3AF', marginBottom: 20 }}>
          Tell us about your game so we can tailor your work.
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <input
            placeholder="Name"
            value={formData.name}
            onChange={e => updateField('name', e.target.value)}
            style={{
              padding: 10,
              borderRadius: 8,
              border: '1px solid #374151',
              background: '#0F172A',
              color: 'white'
            }}
          />
          <input
            placeholder="Birthdate (YYYY-MM-DD)"
            value={formData.birthdate}
            onChange={e => updateField('birthdate', e.target.value)}
            style={{
              padding: 10,
              borderRadius: 8,
              border: '1px solid #374151',
              background: '#0F172A',
              color: 'white'
            }}
          />
          <input
            placeholder="Position (e.g. Guard, Wing, Big)"
            value={formData.position}
            onChange={e => updateField('position', e.target.value)}
            style={{
              padding: 10,
              borderRadius: 8,
              border: '1px solid #374151',
              background: '#0F172A',
              color: 'white'
            }}
          />
          <input
            placeholder="Height (e.g. 6'2)"
            value={formData.height}
            onChange={e => updateField('height', e.target.value)}
            style={{
              padding: 10,
              borderRadius: 8,
              border: '1px solid #374151',
              background: '#0F172A',
              color: 'white'
            }}
          />
          <input
            placeholder="Weight (e.g. 180 lbs)"
            value={formData.weight}
            onChange={e => updateField('weight', e.target.value)}
            style={{
              padding: 10,
              borderRadius: 8,
              border: '1px solid #374151',
              background: '#0F172A',
              color: 'white'
            }}
          />
        </div>

        <button
          onClick={finishOnboarding}
          disabled={saving}
          style={{
            marginTop: 20,
            width: '100%',
            background: saving ? '#9CA3AF' : '#F97316',
            border: 'none',
            padding: 12,
            borderRadius: 999,
            color: 'white',
            fontWeight: 600,
            cursor: 'pointer'
          }}
        >
          {saving ? 'Saving...' : 'Finish & Enter Dashboard'}
        </button>
      </div>
    </div>
  )
}

export default Onboarding
