import './Sidebar.css'

function Sidebar({ activeTab, onTabChange }) {
  const tabs = [
    { id: 'main', label: 'Dashboard', icon: '📊' },
    { id: 'add', label: 'Add Transaction', icon: '➕' },
    { id: 'transactions', label: 'Transactions', icon: '📋' },
    { id: 'reports', label: 'Reports', icon: '📈' }
  ]

  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <h2 className="sidebar-title">Nathan Expense Tracker</h2>
      </div>
      <nav className="sidebar-nav">
        {tabs.map(tab => (
          <button
            key={tab.id}
            className={`sidebar-item ${activeTab === tab.id ? 'active' : ''}`}
            onClick={() => onTabChange(tab.id)}
          >
            <span className="sidebar-icon">{tab.icon}</span>
            <span className="sidebar-label">{tab.label}</span>
          </button>
        ))}
      </nav>
    </div>
  )
}

export default Sidebar

