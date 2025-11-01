import './ExpenseList.css'

function ExpenseList({ expenses, onDeleteExpense }) {
  if (expenses.length === 0) {
    return (
      <div className="expense-list-container">
        <h2>Expenses</h2>
        <p className="empty-message">No expenses added yet. Add your first expense above!</p>
      </div>
    )
  }

  return (
    <div className="expense-list-container">
      <h2>Expenses</h2>
      <div className="expense-list">
        {expenses.map(expense => (
          <div key={expense.id} className="expense-item">
            <div className="expense-info">
              <div className="expense-description">{expense.description}</div>
              <div className="expense-details">
                <span className="expense-category">{expense.category}</span>
                <span className="expense-date">{expense.date}</span>
              </div>
            </div>
            <div className="expense-amount">
              ${expense.amount.toFixed(2)}
            </div>
            <button
              className="delete-btn"
              onClick={() => onDeleteExpense(expense.id)}
              aria-label="Delete expense"
            >
              ×
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}

export default ExpenseList

