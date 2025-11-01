import { useState } from 'react'
import './RecentTransactions.css'

function RecentTransactions({ transactions, onEdit, onDelete }) {
  const [showAll, setShowAll] = useState(false)
  const initialDisplayCount = 5
  const displayedTransactions = showAll 
    ? transactions 
    : transactions.slice(0, initialDisplayCount)

  const formatDate = (dateString) => {
    if (!dateString) return ''
    const date = new Date(dateString)
    return date.toLocaleDateString('en-GB', { 
      day: '2-digit', 
      month: 'short', 
      year: 'numeric' 
    })
  }

  const formatCurrency = (amount) => {
    return `₹${Math.abs(amount).toLocaleString('en-IN', { minimumFractionDigits: 0, maximumFractionDigits: 2 })}`
  }

  if (transactions.length === 0) {
    return (
      <div className="recent-transactions">
        <h2>Recent Transactions</h2>
        <p className="empty-message">No transactions yet. Add your first transaction!</p>
      </div>
    )
  }

  return (
    <div className="recent-transactions">
      <h2>Recent Transactions</h2>
      <div className="transactions-table">
        <div className="table-header">
          <div className="col-date">Date</div>
          <div className="col-description">Description</div>
          <div className="col-category">Category</div>
          <div className="col-account">Account</div>
          <div className="col-amount">Amount</div>
          <div className="col-payment">Payment</div>
          <div className="col-actions">Actions</div>
        </div>
        <div className="table-body">
          {displayedTransactions.map(transaction => (
            <div key={transaction.id} className="table-row">
              <div className="col-date">{formatDate(transaction.date)}</div>
              <div className="col-description">
                <span className={`transaction-icon ${transaction.type === 'expense' ? 'expense' : 'income'}`}>
                  {transaction.type === 'expense' ? '↓' : '↑'}
                </span>
                {transaction.description}
              </div>
              <div className="col-category">
                <span className="category-tag">{transaction.category}</span>
              </div>
              <div className="col-account">{transaction.account}</div>
              <div className={`col-amount ${transaction.type === 'expense' ? 'expense-amount' : 'income-amount'}`}>
                {transaction.type === 'expense' ? '-' : '+'}
                {formatCurrency(transaction.amount)}
              </div>
              <div className="col-payment">{transaction.payment_mode}</div>
              <div className="col-actions">
                <button 
                  className="action-btn edit-btn" 
                  onClick={() => onEdit(transaction)}
                  aria-label="Edit transaction"
                >
                  ✏️
                </button>
                <button 
                  className="action-btn delete-btn" 
                  onClick={() => onDelete(transaction.id)}
                  aria-label="Delete transaction"
                >
                  🗑️
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
      {transactions.length > initialDisplayCount && (
        <button 
          className="show-more-btn" 
          onClick={() => setShowAll(!showAll)}
        >
          {showAll ? 'Show Less' : 'Show More'}
        </button>
      )}
    </div>
  )
}

export default RecentTransactions

