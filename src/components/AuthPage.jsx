import { useState } from 'react';
import axios from 'axios';

const AuthPage = ({ onLoginSuccess }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');

    const normalizedUsername = username.toUpperCase();

    try {
      if (isLogin) {
        const res = await axios.post('https://alaminapi.pythonanywhere.com/api/login', { 
          username: normalizedUsername, 
          password 
        });
        
        if (res.data.is_verified) {
          onLoginSuccess(res.data);
        } else {
          setMessage('ACCOUNT PENDING ADMIN APPROVAL.');
        }
      } else {
        await axios.post('https://alaminapi.pythonanywhere.com/api/register', { 
          username: normalizedUsername, 
          password 
        });
        setMessage('REGISTRATION SENT. PLEASE WAIT FOR ADMIN VERIFICATION.');
        setIsLogin(true);
      }
    } catch (err) {
      setMessage(err.response?.data?.error?.toUpperCase() || 'AUTHENTICATION FAILED.');
    }
  };

  return (
    <div style={{ backgroundColor: '#f4f7f4', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ 
        maxWidth: '450px', 
        width: '100%', 
        backgroundColor: 'white', 
        padding: '40px', 
        borderRadius: '15px', 
        border: '3px solid #036000',
        boxShadow: '0 10px 25px rgba(0,0,0,0.2)',
        fontFamily: 'Arial, sans-serif'
      }}>
        {/* LOGO AREA / HEADER */}
        <div style={{ textAlign: 'center', marginBottom: '30px' }}>
          <h2 style={{ color: '#036000', fontWeight: '900', margin: '0', fontSize: '1.8em' }}>
            {isLogin ? 'AL-HIKMAH FCET COMPLAINT MANAGEMENT SIGN IN' : 'REQUEST ACCESS'}
          </h2>
          <div style={{ height: '4px', width: '60px', backgroundColor: '#E53D34', margin: '10px auto' }}></div>
        </div>
        
        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: '20px' }}>
            <label style={{ display: 'block', fontWeight: '900', color: '#000', marginBottom: '8px', fontSize: '0.9em' }}>
              USERNAME / MATRIC NO:
            </label>
            <input 
              type="text" 
              style={{ 
                width: '100%', padding: '12px', border: '2px solid #ccc', borderRadius: '5px', 
                textTransform: 'uppercase', boxSizing: 'border-box', fontWeight: 'bold', fontSize: '1em' 
              }} 
              value={username}
              onChange={(e) => setUsername(e.target.value.toUpperCase())}
              required 
            />
          </div>

          <div style={{ marginBottom: '25px' }}>
            <label style={{ display: 'block', fontWeight: '900', color: '#000', marginBottom: '8px', fontSize: '0.9em' }}>
              PASSWORD:
            </label>
            <input 
              type="password" 
              style={{ 
                width: '100%', padding: '12px', border: '2px solid #ccc', borderRadius: '5px', 
                boxSizing: 'border-box', fontWeight: 'bold', fontSize: '1em' 
              }} 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required 
            />
          </div>

          <button type="submit" style={{ 
            width: '100%', padding: '15px', background: '#036000', color: 'white', 
            border: 'none', borderRadius: '5px', cursor: 'pointer', fontWeight: '900', 
            fontSize: '1.1em', transition: 'background 0.3s' 
          }}>
            {isLogin ? 'LOGIN TO PORTAL' : 'SUBMIT FOR REVIEW'}
          </button>
        </form>

        {message && (
          <div style={{ 
            backgroundColor: '#fff5f5', border: '1px solid #E53D34', color: '#E53D34', 
            marginTop: '20px', padding: '10px', borderRadius: '5px', textAlign: 'center', fontWeight: 'bold' 
          }}>
            {message}
          </div>
        )}

        <div style={{ margin: '25px 0', borderBottom: '1px solid #eee' }}></div>

        <button 
          onClick={() => setIsLogin(!isLogin)} 
          style={{ 
            width: '100%', background: 'none', border: 'none', color: '#036000', 
            cursor: 'pointer', fontWeight: '900', textDecoration: 'underline', fontSize: '0.9em' 
          }}
        >
          {isLogin ? "NEW STUDENT OR LECTURER? REQUEST ACCESS" : 'HAVE AN ACCOUNT? SIGN IN'}
        </button>
      </div>
    </div>
  );
};

export default AuthPage;