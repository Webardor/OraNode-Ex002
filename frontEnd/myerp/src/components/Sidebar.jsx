import React from 'react';
import { Users, LogOut } from 'lucide-react';

const Sidebar = ({ onLogout }) => {
  return (
    <div style={{ width: '250px', height: '100vh', background: '#2c3e50', color: 'white', padding: '20px', position: 'fixed' }}>
      <h2>MyERP</h2>
      <hr />
      <div style={{ marginTop: '30px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '10px' }}>
        <Users size={20} />
        <span>Employee Report</span>
      </div>
      <div 
        onClick={onLogout}
        style={{ marginTop: 'auto', position: 'absolute', bottom: '20px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '10px' }}
      >
        <LogOut size={20} />
        <span>Logout</span>
      </div>
    </div>
  );
};

export default Sidebar;