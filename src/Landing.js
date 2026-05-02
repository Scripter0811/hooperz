import React from 'react'

function Landing({ setMode }) {
  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        background: 'linear-gradient(135deg, #0B192E, #111827)',
        color: 'white',
        fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, sans-serif',
      }}
    >
      {/* Navbar */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '20px 40px',
        }}
      >
        <div style={{ fontWeight: '700', fontSize: '1.2rem', letterSpacing: '0.08em' }}>
          ELITE HOOPS
        </div>
        <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
          <button
            onClick={() => setMode('auth')}
            style={{
              background: 'transparent',
              border: '1px solid #9CA3AF',
              color: '#E5E7EB',
              padding: '8px 16px',
              borderRadius: '999px',
              cursor: 'pointer',
              fontSize: '0.9rem',
            }}
          >
            Login
          </button>
          <button
            onClick={() => setMode('auth')}
            style={{
              background: '#F97316',
              border: 'none',
              color: 'white',
              padding: '8px 18px',
              borderRadius: '999px',
              cursor: 'pointer',
              fontSize: '0.9rem',
              fontWeight: '600',
            }}
          >
            Join Team
          </button>
        </div>
      </div>

      {/* Hero */}
      <div
        style={{
          flex: 1,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '40px',
        }}
      >
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'minmax(0, 1.2fr) minmax(0, 1fr)',
            gap: '40px',
            maxWidth: '1100px',
            width: '100%',
          }}
        >
          {/* Left: Text */}
          <div>
            <div
              style={{
                textTransform: 'uppercase',
                fontSize: '0.85rem',
                letterSpacing: '0.2em',
                color: '#9CA3AF',
                marginBottom: '12px',
              }}
            >
              Player development platform
            </div>
            <h1
              style={{
                fontSize: '2.6rem',
                lineHeight: 1.1,
                marginBottom: '16px',
                fontWeight: '800',
              }}
            >
              Train smarter. <br /> Play harder.
            </h1>
            <p style={{ color: '#D1D5DB', fontSize: '0.95rem', maxWidth: '480px' }}>
              A modern basketball hub for players to track progress, study drills, upload film, and stay locked in
              with every update that matters.
            </p>

            <div style={{ marginTop: '24px', display: 'flex', gap: '12px' }}>
              <button
                onClick={() => setMode('auth')}
                style={{
                  background: '#F97316',
                  border: 'none',
                  color: 'white',
                  padding: '10px 22px',
                  borderRadius: '999px',
                  cursor: 'pointer',
                  fontSize: '0.95rem',
                  fontWeight: '600',
                }}
              >
                Get Started
              </button>
              <button
                style={{
                  background: 'transparent',
                  border: '1px solid #4B5563',
                  color: '#E5E7EB',
                  padding: '10px 22px',
                  borderRadius: '999px',
                  cursor: 'pointer',
                  fontSize: '0.95rem',
                }}
              >
                View Features
              </button>
            </div>
          </div>

          {/* Right: Placeholder visual */}
          <div
            style={{
              borderRadius: '24px',
              border: '1px solid #374151',
              background:
                'radial-gradient(circle at top left, rgba(249,115,22,0.25), transparent 55%), #020617',
              padding: '20px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              minHeight: '260px',
            }}
          >
            <div style={{ fontSize: '0.8rem', color: '#9CA3AF', marginBottom: '8px' }}>
              Player dashboard preview
            </div>
            <div style={{ fontSize: '1.1rem', fontWeight: '600', marginBottom: '8px' }}>
              Weekly Focus: Shot Creation
            </div>
            <p style={{ fontSize: '0.9rem', color: '#D1D5DB', marginBottom: '16px' }}>
              Break defenders down off the dribble, read help, and finish with confidence from all three levels.
            </p>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
                gap: '10px',
                fontSize: '0.8rem',
              }}
            >
              <div
                style={{
                  background: '#111827',
                  borderRadius: '12px',
                  padding: '10px',
                  border: '1px solid #1F2937',
                }}
              >
                <div style={{ color: '#9CA3AF' }}>Sessions</div>
                <div style={{ fontSize: '1.1rem', fontWeight: '700' }}>4</div>
              </div>
              <div
                style={{
                  background: '#111827',
                  borderRadius: '12px',
                  padding: '10px',
                  border: '1px solid #1F2937',
                }}
              >
                <div style={{ color: '#9CA3AF' }}>Clips Uploaded</div>
                <div style={{ fontSize: '1.1rem', fontWeight: '700' }}>9</div>
              </div>
              <div
                style={{
                  background: '#111827',
                  borderRadius: '12px',
                  padding: '10px',
                  border: '1px solid #1F2937',
                }}
              >
                <div style={{ color: '#9CA3AF' }}>Coach Notes</div>
                <div style={{ fontSize: '1.1rem', fontWeight: '700' }}>3</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Landing
