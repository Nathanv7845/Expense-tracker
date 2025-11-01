import { useState } from 'react'
import './AddTransactionForm.css'

function AddTransactionForm({ onAddTransaction, onCancel, editingTransaction }) {
  const [transactionType, setTransactionType] = useState(editingTransaction?.type || 'expense')
  const [fundType, setFundType] = useState(editingTransaction?.fund_type || 'main')
  const [description, setDescription] = useState(editingTransaction?.description || '')
  const [amount, setAmount] = useState(editingTransaction?.amount || '')
  const [date, setDate] = useState(editingTransaction?.date || new Date().toISOString().split('T')[0])
  const [category, setCategory] = useState(editingTransaction?.category || '')
  const [account, setAccount] = useState(editingTransaction?.account || '')
  const [paymentMode, setPaymentMode] = useState(editingTransaction?.payment_mode || '')
  const [note, setNote] = useState(editingTransaction?.note || '')

  const expenseCategories = [
    'Food & Dining',
    'Transport',
    'Shopping',
    'Bills',
    'Entertainment',
    'Snacks',
    'Bike parking',
    'Others'
  ]

  const incomeCategories = [
    'Salary',
    'Freelance',
    'Investment',
    'Gift',
    'Other'
  ]

  const handleSubmit = (e) => {
    e.preventDefault()
    
    if (!description || !amount || !date || !category || !account || !paymentMode) {
      alert('Please fill in all required fields')
      return
    }

    const transaction = {
      type: transactionType,
      fund_type: fundType,
      description: description.trim(),
      amount: parseFloat(amount),
      date: date,
      category: category,
      account: account.trim(),
      payment_mode: paymentMode,
      note: note.trim()
    }

    if (editingTransaction) {
      transaction.id = editingTransaction.id
      onAddTransaction(transaction, true) // true for edit mode
    } else {
      onAddTransaction(transaction, false) // false for add mode
    }

    // Reset form
    if (!editingTransaction) {
      setDescription('')
      setAmount('')
      setDate(new Date().toISOString().split('T')[0])
      setCategory('')
      setAccount('')
      setPaymentMode('')
      setNote('')
    }
  }

  return (
    <div className="add-transaction-container">
      <div className="form-header">
        <h2>{editingTransaction ? 'Edit Transaction' : 'Add Transaction'}</h2>
        {onCancel && (
          <button className="cancel-btn" onClick={onCancel}>✕</button>
        )}
      </div>
      
      <form onSubmit={handleSubmit} className="transaction-form">
        {/* Transaction Type Toggle */}
        <div className="form-row">
          <div className="form-group full-width">
            <label>Transaction Type</label>
            <div className="type-toggle">
              <button
                type="button"
                className={`type-btn ${transactionType === 'income' ? 'active income' : ''}`}
                onClick={() => setTransactionType('income')}
              >
                Income
              </button>
              <button
                type="button"
                className={`type-btn ${transactionType === 'expense' ? 'active expense' : ''}`}
                onClick={() => setTransactionType('expense')}
              >
                Expense
              </button>
            </div>
          </div>
        </div>

        {/* Fund Type */}
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="fund-type">Fund Type *</label>
            <select
              id="fund-type"
              value={fundType}
              onChange={(e) => setFundType(e.target.value)}
              required
            >
              <option value="main">Main</option>
              <option value="reserved">Reserved</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="date">Date *</label>
            <input
              type="date"
              id="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              required
            />
          </div>
        </div>

        {/* Description and Amount */}
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="description">Description *</label>
            <input
              type="text"
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Enter description"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="amount">Amount (₹) *</label>
            <input
              type="number"
              id="amount"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="0.00"
              step="0.01"
              min="0"
              required
            />
          </div>
        </div>

        {/* Category and Account */}
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="category">Category *</label>
            <select
              id="category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              required
            >
              <option value="">Select category</option>
              {(transactionType === 'expense' ? expenseCategories : incomeCategories).map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="account">Account *</label>
            <input
              type="text"
              id="account"
              value={account}
              onChange={(e) => setAccount(e.target.value)}
              placeholder="e.g., Kotak, HDFC"
              required
            />
          </div>
        </div>

        {/* Payment Mode and Note */}
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="payment-mode">Payment Mode *</label>
            <select
              id="payment-mode"
              value={paymentMode}
              onChange={(e) => setPaymentMode(e.target.value)}
              required
            >
              <option value="">Select payment mode</option>
              <option value="UPI">UPI</option>
              <option value="Card">Card</option>
              <option value="Cash">Cash</option>
              <option value="Bank Transfer">Bank Transfer</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="note">Note</label>
            <input
              type="text"
              id="note"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Optional note"
            />
          </div>
        </div>

        <div className="form-actions">
          <button type="submit" className="submit-btn">
            {editingTransaction ? 'Update Transaction' : 'Add Transaction'}
          </button>
          {onCancel && (
            <button type="button" className="cancel-btn-large" onClick={onCancel}>
              Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  )
}

export default AddTransactionForm

