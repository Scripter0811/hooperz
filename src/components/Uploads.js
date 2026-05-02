import React, { useState } from 'react'
import { supabase } from '../supabase'

function Uploads() {
  const [file, setFile] = useState(null)
  const [uploading, setUploading] = useState(false)

  async function uploadFile() {
    if (!file) {
      alert('Choose a file first')
      return
    }

    setUploading(true)

    const fileName = `${Date.now()}-${file.name}`

    const { error } = await supabase.storage
      .from('uploads')
      .upload(fileName, file)

    setUploading(false)

    if (error) {
      alert(error.message)
    } else {
      alert('Uploaded successfully')
    }
  }

  return (
    <div>
      <h1 style={{ fontSize: '1.6rem', fontWeight: 800, marginBottom: 10 }}>
        Upload Clips
      </h1>
      <p style={{ color: '#9CA3AF', marginBottom: 20 }}>
        Upload game or workout footage for review.
      </p>

      <input
        type="file"
        onChange={e => setFile(e.target.files[0])}
        style={{ marginBottom: 12 }}
      />

      <div>
        <button
          onClick={uploadFile}
          disabled={uploading}
          style={{
            background: uploading ? '#9CA3AF' : '#F97316',
            border: 'none',
            padding: '10px 20px',
            borderRadius: 999,
            color: 'white',
            fontWeight: 600,
            cursor: 'pointer'
          }}
        >
          {uploading ? 'Uploading...' : 'Upload'}
        </button>
      </div>
    </div>
  )
}

export default Uploads
