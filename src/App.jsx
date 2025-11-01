import { useState, useEffect } from 'react'
import { supabase } from './config/supabase'
import Login from './components/Login'
import Signup from './components/Signup'
import Sidebar from './components/Sidebar'
import MainTab from './components/MainTab'
import './App.css'

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [showSignup, setShowSignup] = useState(false)
  const [username, setUsername] = useState('')
  const [userId, setUserId] = useState(null)
  const [transactions, setTransactions] = useState([])
  const [activeTab, setActiveTab] = useState('main')

  const handleSignup = (userData) => {
    // Auto-login after signup
    setUsername(userData.username)
    setUserId(userData.id)
    setIsAuthenticated(true)
    setShowSignup(false)
  }

  const handleLogin = (userData) => {
    setUsername(userData.username)
    setUserId(userData.id)
    setIsAuthenticated(true)
    setShowSignup(false)
  }

  const handleLogout = () => {
    setIsAuthenticated(false)
    setUsername('')
    setUserId(null)
    setTransactions([])
  }

  // Load transactions from Supabase
  const loadTransactions = async () => {
    if (!userId) return

    try {
      const { data, error } = await supabase
        .from('transactions')
        .select('*')
        .eq('user_id', userId)
        .order('date', { ascending: false })

      if (error) throw error
      setTransactions(data || [])
    } catch (error) {
      console.error('Error loading transactions:', error)
    }
  }

  // Load transactions when user logs in
  useEffect(() => {
    if (isAuthenticated && userId) {
      loadTransactions()
    }
  }, [isAuthenticated, userId])

  if (!isAuthenticated) {
    if (showSignup) {
      return (
        <Signup 
          onSignup={handleSignup} 
          onSwitchToLogin={() => setShowSignup(false)} 
        />
      )
    }
    return (
      <Login 
        onLogin={handleLogin} 
        onSwitchToSignup={() => setShowSignup(true)} 
      />
    )
  }

  return (
    <div className="app">
      <Sidebar activeTab={activeTab} onTabChange={setActiveTab} />
      <div className="app-content">
        <div className="app-header">
          <div className="header-content">
            <span className="welcome-text">Welcome, {username}!</span>
            <button className="logout-btn" onClick={handleLogout}>Logout</button>
          </div>
        </div>
        
        <div className="main-container">
          {activeTab === 'main' && (
            <MainTab 
              userId={userId}
              transactions={transactions}
              onTransactionChange={loadTransactions}
            />
          )}
          
          {activeTab === 'add' && (
            <div className="coming-soon">Add Transaction Tab - Coming Soon</div>
          )}
          
          {activeTab === 'transactions' && (
            <div className="coming-soon">Transactions Tab - Coming Soon</div>
          )}
          
          {activeTab === 'reports' && (
            <div className="coming-soon">Reports Tab - Coming Soon</div>
          )}
        </div>
      </div>
    </div>
  )
}

export default App

