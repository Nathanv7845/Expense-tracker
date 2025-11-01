import { useState, useEffect } from 'react'
import { supabase } from '../config/supabase'
import DashboardSummary from './DashboardSummary'
import RecentTransactions from './RecentTransactions'
import AddTransactionForm from './AddTransactionForm'
import './MainTab.css'

function MainTab({ userId, transactions, onTransactionChange }) {
  const [showAddForm, setShowAddForm] = useState(false)
  const [editingTransaction, setEditingTransaction] = useState(null)
  const [fundTypeFilter, setFundTypeFilter] = useState('main') // 'main' or 'reserved' or 'all'
  
  // Get current month in YYYY-MM format for default
  const getCurrentMonth = () => {
    const now = new Date()
    return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`
  }
  
  const [selectedMonth, setSelectedMonth] = useState(getCurrentMonth())
  
  // Filter transactions by selected month
  const filterByMonth = (transactionsList) => {
    return transactionsList.filter(transaction => {
      const transactionDate = new Date(transaction.date)
      const transactionYear = transactionDate.getFullYear()
      const transactionMonth = String(transactionDate.getMonth() + 1).padStart(2, '0')
      const transactionMonthKey = `${transactionYear}-${transactionMonth}`
      return transactionMonthKey === selectedMonth
    })
  }

  // Calculate totals based on fund type filter and month
  const calculateTotals = () => {
    let filteredTransactions = transactions

    // First filter by month
    filteredTransactions = filterByMonth(transactions)

    // Then filter by fund type
    if (fundTypeFilter === 'main') {
      // Show only Main transactions
      filteredTransactions = filteredTransactions.filter(t => t.fund_type === 'main')
    } else if (fundTypeFilter === 'reserved') {
      // Show only Reserved transactions
      filteredTransactions = filteredTransactions.filter(t => t.fund_type === 'reserved')
    } else {
      // 'all' shows all transactions (Main + Reserved)
      // Already filtered by month, so keep all
    }

    const totalIncome = filteredTransactions
      .filter(t => t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0)

    const totalExpense = filteredTransactions
      .filter(t => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0)

    const overallBalance = totalIncome - totalExpense

    return { totalIncome, totalExpense, overallBalance }
  }

  const { totalIncome, totalExpense, overallBalance } = calculateTotals()

  // Get recent transactions (filtered by month, sorted by date, newest first)
  const recentTransactions = filterByMonth([...transactions])
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 20)
    
  // Format month for display
  const formatMonthForDisplay = (monthKey) => {
    const [year, month] = monthKey.split('-')
    const monthNames = [
      'January', 'February', 'March', 'April', 'May', 'June',
      'July', 'August', 'September', 'October', 'November', 'December'
    ]
    return `${monthNames[parseInt(month) - 1]} ${year}`
  }

  const handleAddTransaction = async (transactionData, isEdit) => {
    try {
      if (isEdit) {
        // Update transaction in Supabase
        const { error } = await supabase
          .from('transactions')
          .update({
            type: transactionData.type,
            fund_type: transactionData.fund_type,
            description: transactionData.description,
            amount: transactionData.amount,
            date: transactionData.date,
            category: transactionData.category,
            account: transactionData.account,
            payment_mode: transactionData.payment_mode,
            note: transactionData.note,
            updated_at: new Date().toISOString()
          })
          .eq('id', transactionData.id)
          .eq('user_id', userId)

        if (error) throw error
      } else {
        // Insert new transaction in Supabase
        const { error } = await supabase
          .from('transactions')
          .insert([
            {
              user_id: userId,
              type: transactionData.type,
              fund_type: transactionData.fund_type,
              description: transactionData.description,
              amount: transactionData.amount,
              date: transactionData.date,
              category: transactionData.category,
              account: transactionData.account,
              payment_mode: transactionData.payment_mode,
              note: transactionData.note
            }
          ])

        if (error) throw error
      }

      // Refresh transactions
      await onTransactionChange()
      setShowAddForm(false)
      setEditingTransaction(null)
    } catch (error) {
      console.error('Error saving transaction:', error)
      alert('Error saving transaction. Please try again.')
    }
  }

  const handleEdit = (transaction) => {
    setEditingTransaction(transaction)
    setShowAddForm(true)
  }

  const handleDelete = async (transactionId) => {
    if (!window.confirm('Are you sure you want to delete this transaction?')) {
      return
    }

    try {
      const { error } = await supabase
        .from('transactions')
        .delete()
        .eq('id', transactionId)
        .eq('user_id', userId)

      if (error) throw error

      // Refresh transactions
      await onTransactionChange()
    } catch (error) {
      console.error('Error deleting transaction:', error)
      alert('Error deleting transaction. Please try again.')
    }
  }

  if (showAddForm) {
    return (
      <div className="main-tab">
        <AddTransactionForm
          onAddTransaction={handleAddTransaction}
          onCancel={() => {
            setShowAddForm(false)
            setEditingTransaction(null)
          }}
          editingTransaction={editingTransaction}
        />
      </div>
    )
  }

  return (
    <div className="main-tab">
      <div className="main-header">
        <div>
          <h1 className="dashboard-title">Dashboard</h1>
          <p className="dashboard-subtitle">Welcome back, here's your financial overview.</p>
        </div>
        <button 
          className="add-transaction-btn"
          onClick={() => setShowAddForm(true)}
        >
          + Add Transaction
        </button>
      </div>

      {/* Month and Fund Type Filters */}
      <div className="filters-container">
        <div className="month-filter">
          <label htmlFor="month-selector">
            <span className="filter-icon">📅</span>
            Month:
          </label>
          <input
            type="month"
            id="month-selector"
            value={selectedMonth}
            onChange={(e) => setSelectedMonth(e.target.value)}
            className="month-selector"
          />
          <span className="month-display">{formatMonthForDisplay(selectedMonth)}</span>
        </div>
        
        <div className="fund-type-filter">
          <label>Fund Type:</label>
          <select 
            value={fundTypeFilter} 
            onChange={(e) => setFundTypeFilter(e.target.value)}
            className="filter-select"
          >
            <option value="main">Main</option>
            <option value="reserved">Reserved</option>
            <option value="all">All</option>
          </select>
        </div>
      </div>

      {/* Summary Cards */}
      <DashboardSummary
        totalIncome={totalIncome}
        totalExpense={totalExpense}
        overallBalance={overallBalance}
        fundTypeFilter={fundTypeFilter}
      />

      {/* Recent Transactions */}
      <RecentTransactions
        transactions={recentTransactions}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />
    </div>
  )
}

export default MainTab

