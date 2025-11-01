import './ExpenseSummary.css'

function ExpenseSummary({ expenses }) {
  const total = expenses.reduce((sum, expense) => sum + expense.amount, 0)
  const categoryTotals = expenses.reduce((acc, expense) => {
    acc[expense.category] = (acc[expense.category] || 0) + expense.amount
    return acc
  }, {})

  const topCategory = Object.keys(categoryTotals).reduce((a, b) => 
    categoryTotals[a] > categoryTotals[b] ? a : b, 
    Object.keys(categoryTotals)[0]
  ) || 'N/A'

  return (
    <div className="expense-summary">
      <div className="summary-card">
        <div className="summary-label">Total Expenses</div>
        <div className="summary-value total">${total.toFixed(2)}</div>
      </div>
      <div className="summary-card">
        <div className="summary-label">Number of Expenses</div>
        <div className="summary-value count">{expenses.length}</div>
      </div>
      <div className="summary-card">
        <div className="summary-label">Top Category</div>
        <div className="summary-value category">{topCategory}</div>
      </div>
    </div>
  )
}

export default ExpenseSummary

