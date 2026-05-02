import React, { useState } from 'react';

const Login = ({ onLogin }) => {
  const [user, setUser] = useState('');
  const [pass, setPass] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simple static check for testing
    if (user === 'admin' && pass === 'admin') {
      onLogin();
    } else {
      alert('Ghalat credentials!');
    }
  };

  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', background: '#f4f7f6' }}>
      <form onSubmit={handleSubmit} style={{ background: 'white', padding: '40px', borderRadius: '8px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}>
        <h3>ERP Login</h3>
        <input type="text" placeholder="Username" value={user} onChange={(e) => setUser(e.target.value)} style={{ display: 'block', margin: '10px 0', padding: '10px', width: '250px' }} />
        <input type="password" placeholder="Password" value={pass} onChange={(e) => setPass(e.target.value)} style={{ display: 'block', margin: '10px 0', padding: '10px', width: '250px' }} />
        <button type="submit" style={{ width: '100%', padding: '10px', background: '#3498db', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>Login</button>
      </form>
    </div>
  );
};

export default Login;