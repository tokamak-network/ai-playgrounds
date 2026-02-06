'use client'

import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="nes-container is-dark with-title">
      <p className="title" style={{ backgroundColor: '#050510' }}>
        ⚠️ SIGNAL LOST
      </p>

      <div style={{ textAlign: 'center', padding: '3rem 0' }}>
        <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>🌌</div>
        <p
          style={{
            color: '#ff0000',
            fontSize: '1.2rem',
            textShadow: '0 0 10px #ff0000',
            marginBottom: '1rem',
          }}
        >
          404
        </p>
        <p style={{ color: '#888', fontSize: '0.7rem', marginBottom: '2rem' }}>
          This sector of space does not exist.
        </p>
        <Link href="/">
          <button className="nes-btn is-primary" style={{ fontSize: '0.6rem' }}>
            🚀 RETURN TO BASE
          </button>
        </Link>
      </div>
    </div>
  )
}
