import React, { useState } from 'react';
import Login from './pages/Login';
import Sidebar from './components/Sidebar';
import EmployeeReport from './pages/EmployeeReport';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  if (!isLoggedIn) {
    return <Login onLogin={() => setIsLoggedIn(true)} />;
  }

  return (
    <div style={{ display: 'flex' }}>
      <Sidebar onLogout={() => setIsLoggedIn(false)} />
      <div style={{ marginLeft: '250px', width: '100%', minHeight: '100vh', background: '#fff' }}>
        <EmployeeReport />
      </div>
    </div>
  );
}

export default App;