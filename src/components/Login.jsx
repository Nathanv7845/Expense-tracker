import { useState } from 'react'
import { supabase } from '../config/supabase'
import { hashPassword } from '../utils/passwordHash'
import './Login.css'

function Login({ onLogin, onSwitchToSignup }) {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    
    if (!username || !password) {
      setError('Please enter both username and password')
      setLoading(false)
      return
    }

    try {
      // Get user from Supabase
      const { data: userData, error: fetchError } = await supabase
        .from('users')
        .select('*')
        .eq('username', username.trim())
        .single()

      if (fetchError || !userData) {
        setError('Invalid username or password')
        setLoading(false)
        return
      }

      // Verify password
      const passwordHash = hashPassword(password)
      if (passwordHash !== userData.password_hash) {
        setError('Invalid username or password')
        setLoading(false)
        return
      }

      // Success - call onLogin
      setError('')
      onLogin({
        username: username.trim(),
        id: userData.id
      })
    } catch (err) {
      setError(err.message || 'An error occurred during login. Please try again.')
      console.error('Login error:', err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="login-header">
          <h1 className="login-title">💰 Nathan Expense Tracker</h1>
          <p className="login-subtitle">Sign in to track your expenses</p>
        </div>
        <form onSubmit={handleSubmit} className="login-form">
          <div className="form-group">
            <label htmlFor="username">Username</label>
            <input
              type="text"
              id="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Enter your username"
              autoComplete="username"
            />
          </div>
          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              autoComplete="current-password"
            />
          </div>
          {error && <div className="error-message">{error}</div>}
          <button type="submit" className="login-btn" disabled={loading}>
            {loading ? 'Signing In...' : 'Sign In'}
          </button>
        </form>
        <div className="login-footer">
          <p>
            Don't have an account?{' '}
            <button className="switch-link" onClick={onSwitchToSignup}>
              Sign Up
            </button>
          </p>
        </div>
      </div>
    </div>
  )
}

export default Login

