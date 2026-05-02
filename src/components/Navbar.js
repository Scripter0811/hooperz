import React from 'react'

function Navbar({ setPage }) {
  return (
    <div style={{
      textAlign: 'center',
      marginBottom: '20px',
      backgroundColor: '#f5f5f5',
      padding: '10px',
      borderBottom: '2px solid #ddd'
    }}>
      <button onClick={() => setPage('dashboard')}>Dashboard</button>
      <button onClick={() => setPage('upload')}>Upload</button>
      <button onClick={() => setPage('notes')}>Notes</button>
      <button onClick={() => setPage('drills')}>Drills</button>
      <button onClick={() => setPage('lessons')}>Lessons</button>
    </div>
  )
}

export default Navbar
