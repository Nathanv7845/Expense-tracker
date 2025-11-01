import './DashboardSummary.css'

function DashboardSummary({ totalIncome, totalExpense, overallBalance, fundTypeFilter }) {
  const formatCurrency = (amount, showSign = false) => {
    // For income and expense, show absolute value (always positive display)
    // For balance, show actual value with proper sign
    if (showSign) {
      return `₹${amount.toLocaleString('en-IN', { minimumFractionDigits: 0, maximumFractionDigits: 2 })}`
    }
    return `₹${Math.abs(amount).toLocaleString('en-IN', { minimumFractionDigits: 0, maximumFractionDigits: 2 })}`
  }

  return (
    <div className="dashboard-summary">
      <div className="summary-card income-card">
        <div className="card-content">
          <div className="card-info">
            <div className="card-label">Total Income</div>
            <div className="card-value">{formatCurrency(totalIncome)}</div>
          </div>
          <div className="card-icon">📈</div>
        </div>
      </div>
      <div className="summary-card expense-card">
        <div className="card-content">
          <div className="card-info">
            <div className="card-label">Total Expense</div>
            <div className="card-value">{formatCurrency(totalExpense)}</div>
          </div>
          <div className="card-icon">📉</div>
        </div>
      </div>
      <div className={`summary-card balance-card ${overallBalance < 0 ? 'negative-balance' : ''}`}>
        <div className="card-content">
          <div className="card-info">
            <div className="card-label">Overall Balance</div>
            <div className="card-value">{formatCurrency(overallBalance, true)}</div>
          </div>
          <div className="card-icon">💰</div>
        </div>
      </div>
    </div>
  )
}

export default DashboardSummary

