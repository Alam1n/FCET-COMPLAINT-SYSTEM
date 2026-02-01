import { useState } from 'react';
import StudentDashboard from './components/StudentDashboard';
import LecturerDashboard from './components/LecturerDashboard';
import AdminDashboard from './components/AdminDashboard';
import AuthPage from './components/AuthPage';
import './App.css';

const App = () => {
  const [user, setUser] = useState(null); // Stores { username, role, id }

  const handleLogout = () => {
    setUser(null);
  };

  return (
    <div className="app-wrapper" style={{ backgroundColor: '#f4f7f4', minHeight: '100vh' }}>
      {!user ? (
        <AuthPage onLoginSuccess={(userData) => setUser(userData)} />
      ) : (
        <>
          {/* GLOBAL UNIVERSITY NAVBAR */}
          <nav style={{ 
            padding: '15px 30px', 
            background: '#036000', 
            display: 'flex', 
            justifyContent: 'space-between', 
            alignItems: 'center',
            boxShadow: '0 2px 10px rgba(0,0,0,0.2)',
            position: 'sticky',
            top: 0,
            zIndex: 1000
          }}>
            <span style={{ 
              color: 'white', 
              fontWeight: '900', 
              fontSize: '1.1em',
              letterSpacing: '0.5px'
            }}>
              LOGGED IN AS: <span style={{ color: '#ffeb3b' }}>{user.username}</span> 
              <span style={{ marginLeft: '10px', fontSize: '0.8em', opacity: 0.9 }}>[{user.role.toUpperCase()}]</span>
            </span>
            
            <button 
              onClick={handleLogout} 
              style={{ 
                padding: '8px 20px', 
                background: '#E53D34', 
                color: 'white', 
                border: 'none', 
                borderRadius: '5px', 
                fontWeight: '900', 
                cursor: 'pointer',
                boxShadow: '0 2px 4px rgba(0,0,0,0.2)',
                transition: '0.3s'
              }}
              onMouseOver={(e) => e.target.style.background = '#b71c1c'}
              onMouseOut={(e) => e.target.style.background = '#E53D34'}
            >
              LOGOUT
            </button>
          </nav>

          <main style={{ padding: '0px' }}>
            {user.role === 'student' && <StudentDashboard user={user} />}
            {user.role === 'lecturer' && <LecturerDashboard user={user} />}
            {user.role === 'admin' && <AdminDashboard user={user} />}
          </main>
        </>
      )}
    </div>
  );
};

export default App;