import React, { useState, useEffect } from 'react';
import SimpleDashboard from './components/SimpleDashboard';
import Login from './components/Login';
import { authApi } from './services/api';
import './App.css';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check if user is already authenticated
    const checkAuth = () => {
      const user = authApi.getCurrentUser();
      const hasToken = authApi.isAuthenticated();

      console.log('Auth check - user:', user);
      console.log('Auth check - hasToken:', hasToken);
      console.log('Auth check - user.role:', user?.role);

      if (hasToken && user && user.role === 'bom') {
        setIsAuthenticated(true);
      } else {
        setIsAuthenticated(false);
        // Clear invalid auth data
        localStorage.removeItem('authToken');
        sessionStorage.removeItem('authToken');
        localStorage.removeItem('userInfo');
        sessionStorage.removeItem('userInfo');
      }

      setIsLoading(false);
    };

    checkAuth();
  }, []);

  const handleLoginSuccess = () => {
    setIsAuthenticated(true);
  };

  if (isLoading) {
    return (
      <div className="App">
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          height: '100vh',
          background: '#f8fafc'
        }}>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>📊</div>
            <div>Đang kiểm tra xác thực...</div>
          </div>
        </div>
      </div>
    );
  }



  return (
    <div className="App">
      {isAuthenticated ? (
        <SimpleDashboard />
      ) : (
        <Login onLoginSuccess={handleLoginSuccess} />
      )}
    </div>
  );
}

export default App;
