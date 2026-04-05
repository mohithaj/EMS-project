import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { AlertCircle } from 'lucide-react'

export default function Register() {
  const [form, setForm] = useState({ name: '', email: '', password: '', department: '', student_id: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const { register } = useAuth()
  const navigate = useNavigate()

  const handleChange = e => setForm(p => ({ ...p, [e.target.name]: e.target.value }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      await register(form)
      navigate('/dashboard')
    } catch (err) {
      setError(err.response?.data?.error || 'Registration failed.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="login-page">
      <div style={{ width: '100%', maxWidth: 480, padding: '1rem', position: 'relative' }}>
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <h1 style={{ fontFamily: 'Playfair Display, serif', color: '#ffffff', fontSize: '2.2rem', fontWeight: 700 }}>PTU EMS</h1>
          <p style={{ color: 'rgba(255,255,255,0.55)', marginTop: '0.4rem', fontSize: '0.875rem' }}>Puducherry Technological University</p>
        </div>
        <div style={{ background: 'white', borderRadius: '16px', padding: '2.5rem', boxShadow: '0 24px 64px rgba(0,0,0,0.3)' }}>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 600, marginBottom: '0.35rem' }}>Create Account</h2>
          <p style={{ color: '#6b7280', fontSize: '0.875rem', marginBottom: '1.75rem' }}>Register as a student to access PTU events</p>

          {error && (
            <div style={{ display:'flex', alignItems:'center', gap:'0.5rem', background:'#fef2f2', color:'#dc2626', padding:'0.75rem 1rem', borderRadius:'8px', marginBottom:'1.25rem', fontSize:'0.875rem' }}>
              <AlertCircle size={16} />{error}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
              <div>
                <label className="form-label">Full Name *</label>
                <input className="form-input" name="name" value={form.name} onChange={handleChange} required placeholder="Your name" />
              </div>
              <div>
                <label className="form-label">Student ID</label>
                <input className="form-input" name="student_id" value={form.student_id} onChange={handleChange} placeholder="CS2021001" />
              </div>
            </div>
            <div style={{ marginBottom: '1rem' }}>
              <label className="form-label">Email *</label>
              <input className="form-input" type="email" name="email" value={form.email} onChange={handleChange} required placeholder="student@ptu.edu.in" />
            </div>
            <div style={{ marginBottom: '1rem' }}>
              <label className="form-label">Department</label>
              <select className="form-input" name="department" value={form.department} onChange={handleChange}>
                <option value="">Select department</option>
                {['Computer Science','Electronics','Mechanical','Civil','Chemical','Information Technology','Electrical'].map(d => (
                  <option key={d} value={d}>{d}</option>
                ))}
              </select>
            </div>
            <div style={{ marginBottom: '1.75rem' }}>
              <label className="form-label">Password *</label>
              <input className="form-input" type="password" name="password" value={form.password} onChange={handleChange} required placeholder="Min 6 characters" minLength={6} />
            </div>
            <button type="submit" disabled={loading} style={{
              width: '100%', padding: '0.8rem', background: loading ? '#9ca3af' : 'var(--navy)',
              color: 'white', border: 'none', borderRadius: '8px',
              fontFamily: 'Source Sans 3, sans-serif', fontSize: '1rem', fontWeight: 600,
              cursor: loading ? 'not-allowed' : 'pointer'
            }}>
              {loading ? 'Creating account...' : 'Create Account'}
            </button>
          </form>

          <p style={{ textAlign: 'center', marginTop: '1.5rem', fontSize: '0.875rem', color: '#6b7280' }}>
            Already have an account?{' '}
            <Link to="/login" style={{ color: 'var(--navy)', fontWeight: 600, textDecoration: 'none' }}>Sign in</Link>
          </p>
        </div>
      </div>
    </div>
  )
}
