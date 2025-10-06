import React, { useState } from 'react'
import { AuthProvider, useAuth } from './contexts/AuthContext'
import ErrorBoundary from './components/ErrorBoundary'
import SignUp from './pages/SignUp'
import Login from './pages/Login'
import AddDepartment from './pages/AddDepartment'


const AppContent = () => {
  const [currentPage, setCurrentPage] = useState('signup')
  const { isAuthenticated, isLoading } = useAuth()

  React.useEffect(() => {
    if (isAuthenticated && currentPage === 'login') {
      setCurrentPage('add-department')
    } else if (!isAuthenticated && currentPage === 'add-department') {
      setCurrentPage('login')
    }
  }, [isAuthenticated, currentPage])
  if (isLoading) {
    return (
      <div className="loading-container">
        <div>Loading...</div>
      </div>
    )
  }

  const renderPage = () => {
    switch(currentPage) {
      case 'signup':
      case 'register':
        return <SignUp onNavigate={setCurrentPage} />
      case 'login':
        return <Login onNavigate={setCurrentPage} />
      case 'add-department':
        return <AddDepartment onNavigate={setCurrentPage} />
      default:
        return <SignUp onNavigate={setCurrentPage} />
    }
  }

  return (
    <div>
      {renderPage()}
    </div>
  )
}

// Main App with Providers
const App = () => {
  return (
    <ErrorBoundary>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </ErrorBoundary>
  )
}

export default App
