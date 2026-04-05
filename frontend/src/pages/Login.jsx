import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { Eye, EyeOff, AlertCircle } from 'lucide-react'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPw, setShowPw] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const { login } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      await login(email, password)
      navigate('/dashboard')
    } catch (err) {
      setError(err.response?.data?.error || 'Login failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="login-page">
      {/* Background pattern */}
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: 'radial-gradient(circle at 20% 50%, rgba(255,255,255,0.04) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(232,160,32,0.08) 0%, transparent 40%)',
        pointerEvents: 'none'
      }} />

      <div style={{ width: '100%', maxWidth: 440, padding: '1rem', position: 'relative' }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
          <h1 style={{ fontFamily: 'Playfair Display, serif', color: '#ffffff', fontSize: '2.5rem', fontWeight: 700, letterSpacing: '-0.02em' }}>
            PTU EMS
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.55)', marginTop: '0.5rem', fontSize: '0.9rem' }}>
            Puducherry Technological University
          </p>
        </div>

        {/* Card */}
        <div style={{
          background: 'white',
          borderRadius: '16px',
          padding: '2.5rem',
          boxShadow: '0 24px 64px rgba(0,0,0,0.3)'
        }}>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 600, marginBottom: '0.4rem', color: '#1a1f3a' }}>Sign in</h2>
          <p style={{ color: '#6b7280', fontSize: '0.875rem', marginBottom: '1.75rem' }}>
            Enter your email and password to access your account
          </p>

          {error && (
            <div style={{
              display: 'flex', alignItems: 'center', gap: '0.5rem',
              background: '#fef2f2', color: '#dc2626', padding: '0.75rem 1rem',
              borderRadius: '8px', marginBottom: '1.25rem', fontSize: '0.875rem'
            }}>
              <AlertCircle size={16} />
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div style={{ marginBottom: '1.25rem' }}>
              <label className="form-label">Email</label>
              <input
                type="email"
                className="form-input"
                placeholder="student@ptu.edu.in"
                value={email}
                onChange={e => setEmail(e.target.value)}
                required
              />
            </div>

            <div style={{ marginBottom: '1.75rem' }}>
              <label className="form-label">Password</label>
              <div style={{ position: 'relative' }}>
                <input
                  type={showPw ? 'text' : 'password'}
                  className="form-input"
                  placeholder="••••••••"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  required
                  style={{ paddingRight: '2.75rem' }}
                />
                <button
                  type="button"
                  onClick={() => setShowPw(!showPw)}
                  style={{
                    position: 'absolute', right: '0.75rem', top: '50%', transform: 'translateY(-50%)',
                    background: 'none', border: 'none', cursor: 'pointer', color: '#9ca3af', padding: 0
                  }}
                >
                  {showPw ? <EyeOff size={17} /> : <Eye size={17} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              style={{
                width: '100%', padding: '0.8rem',
                background: loading ? '#9ca3af' : 'var(--navy)',
                color: 'white', border: 'none', borderRadius: '8px',
                fontFamily: 'Source Sans 3, sans-serif', fontSize: '1rem', fontWeight: 600,
                cursor: loading ? 'not-allowed' : 'pointer', transition: 'background 0.2s'
              }}
            >
              {loading ? 'Signing in...' : 'Sign In'}
            </button>
          </form>

          <p style={{ textAlign: 'center', marginTop: '1.5rem', fontSize: '0.875rem', color: '#6b7280' }}>
            Don't have an account?{' '}
            <Link to="/register" style={{ color: 'var(--navy)', fontWeight: 600, textDecoration: 'none' }}>
              Register here
            </Link>
          </p>

          {/* Demo credentials */}
          <div style={{
            background: '#f8f9ff', borderRadius: '10px', padding: '1rem 1.25rem',
            marginTop: '1.5rem', border: '1px solid #e0e5ff'
          }}>
            <p style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--navy)', marginBottom: '0.4rem' }}>
              Admin Demo Credentials:
            </p>
            <p style={{ fontSize: '0.8rem', color: '#4b5563' }}>Email: <code style={{ background: '#e8ecff', padding: '1px 5px', borderRadius: 4 }}>admin@ptu.edu.in</code></p>
            <p style={{ fontSize: '0.8rem', color: '#4b5563', marginTop: '0.2rem' }}>Password: <code style={{ background: '#e8ecff', padding: '1px 5px', borderRadius: 4 }}>admin123</code></p>
          </div>
        </div>
      </div>
    </div>
  )
}
