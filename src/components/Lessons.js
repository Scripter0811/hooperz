import React, { useEffect, useState } from 'react'
import { supabase } from '../supabase'

function Lessons() {
  const [drills, setDrills] = useState([])

  useEffect(() => {
    async function loadDrills() {
      const { data, error } = await supabase.from('drills').select('*')

      if (!error) setDrills(data || [])
    }

    loadDrills()
  }, [])

  return (
    <div>
      <h1 style={{ fontSize: '1.6rem', fontWeight: 800, marginBottom: 10 }}>
        Drills
      </h1>
      <p style={{ color: '#9CA3AF', marginBottom: 20 }}>
        Work through your assigned drills and concepts.
      </p>

      {drills.length === 0 && (
        <p style={{ color: '#9CA3AF' }}>No drills yet.</p>
      )}

      {drills.map(d => (
        <div
          key={d.id}
          style={{
            background: '#111827',
            padding: 16,
            borderRadius: 12,
            border: '1px solid #1F2937',
            marginBottom: 12
          }}
        >
          <h2 style={{ fontSize: '1.2rem', marginBottom: 6 }}>{d.title}</h2>
          <p style={{ color: '#D1D5DB', marginBottom: 8 }}>{d.description}</p>
          {d.video_url && (
            <video
              src={d.video_url}
              controls
              style={{ width: '100%', borderRadius: 8 }}
            />
          )}
        </div>
      ))}
    </div>
  )
}

export default Lessons
