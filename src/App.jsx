import { useState } from 'react'
import './App.css'
import UserList from './components/UserList'
import ProductList from './components/ProductList'

function App() {
  const [activeTab, setActiveTab] = useState('users')
  const [globalError, setGlobalError] = useState(null)

  const dismissError = () => setGlobalError(null)

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-content">
          <div className="header-brand">
            <i className="fas fa-bug"></i>
            <div>
              <h1>Debug <span>Master</span></h1>
              <p className="header-subtitle">Interactive Debugging Challenge</p>
            </div>
          </div>
        </div>
      </header>

      <nav className="tab-nav">
        <button
          id="tab-users"
          className={`tab-btn ${activeTab === 'users' ? 'active' : ''}`}
          onClick={() => setActiveTab('users')}
        >
          <i className="fas fa-users"></i>
          Users
        </button>
        <button
          id="tab-products"
          className={`tab-btn ${activeTab === 'products' ? 'active' : ''}`}
          onClick={() => setActiveTab('products')}
        >
          <i className="fas fa-box-open"></i>
          Products
        </button>
      </nav>

      <main className="app-main">
        {globalError && (
          <div className="error-banner" role="alert">
            <i className="fas fa-exclamation-triangle"></i>
            <p>{globalError}</p>
            <button onClick={dismissError}>Dismiss</button>
          </div>
        )}

        {activeTab === 'users' && <UserList onError={setGlobalError} />}
        {activeTab === 'products' && <ProductList />}
      </main>
    </div>
  )
}

export default App
