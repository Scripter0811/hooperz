import React, { useEffect, useState } from 'react'
import { supabase } from '../supabase'

function Notes() {
  const [notes, setNotes] = useState([])
  const [text, setText] = useState('')
  const [saving, setSaving] = useState(false)

  async function loadNotes() {
    const {
      data: { user }
    } = await supabase.auth.getUser()

    const { data, error } = await supabase
      .from('notes')
      .select('*')
      .eq('user_id', user.id)
      .order('id', { ascending: false })

    if (!error) setNotes(data || [])
  }

  async function addNote() {
    if (!text.trim()) return
    setSaving(true)

    const {
      data: { user }
    } = await supabase.auth.getUser()

    await supabase.from('notes').insert({
      user_id: user.id,
      content: text
    })

    setText('')
    setSaving(false)
    loadNotes()
  }

  useEffect(() => {
    loadNotes()
  }, [])

  return (
    <div>
      <h1 style={{ fontSize: '1.6rem', fontWeight: 800, marginBottom: 10 }}>
        Notes
      </h1>
      <p style={{ color: '#9CA3AF', marginBottom: 20 }}>
        Track what you’re learning, feeling, and focusing on.
      </p>

      <textarea
        value={text}
        onChange={e => setText(e.target.value)}
        placeholder="Write a note..."
        style={{
          width: '100%',
          minHeight: 80,
          padding: 10,
          borderRadius: 8,
          border: '1px solid #374151',
          background: '#0F172A',
          color: 'white',
          marginBottom: 10
        }}
      />

      <button
        onClick={addNote}
        disabled={saving}
        style={{
          background: saving ? '#9CA3AF' : '#F97316',
          border: 'none',
          padding: '8px 16px',
          borderRadius: 999,
          color: 'white',
          fontWeight: 600,
          cursor: 'pointer',
          marginBottom: 20
        }}
      >
        {saving ? 'Saving...' : 'Add Note'}
      </button>

      {notes.map(n => (
        <div
          key={n.id}
          style={{
            background: '#111827',
            padding: 12,
            borderRadius: 8,
            border: '1px solid #1F2937',
            marginBottom: 8
          }}
        >
          <p style={{ color: '#E5E7EB' }}>{n.content}</p>
        </div>
      ))}
    </div>
  )
}

export default Notes
