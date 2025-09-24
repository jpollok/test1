import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import LeaveForm from './components/LeaveForm';
import LeaveList from './components/LeaveList';
import Login from './components/Login';
import './App.css';

function App() {
  const [user, setUser] = useState(null);
  const [leaves, setLeaves] = useState([]);

  // Check for stored user on app load
  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }

    // Load sample leave data
    const sampleLeaves = [
      {
        id: 1,
        employeeName: 'John Doe',
        leaveType: 'Annual Leave',
        startDate: '2025-09-15',
        endDate: '2025-09-20',
        reason: 'Family vacation',
        status: 'pending',
        appliedDate: '2025-09-05'
      },
      {
        id: 2,
        employeeName: 'Jane Smith',
        leaveType: 'Sick Leave',
        startDate: '2025-09-12',
        endDate: '2025-09-14',
        reason: 'Medical treatment',
        status: 'approved',
        appliedDate: '2025-09-10'
      }
    ];
    setLeaves(sampleLeaves);
  }, []);

  const handleLogin = (userData) => {
    setUser(userData);
    localStorage.setItem('user', JSON.stringify(userData));
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('user');
  };

  const handleLeaveSubmit = (leaveData) => {
    const newLeave = {
      id: leaves.length + 1,
      ...leaveData,
      status: 'pending',
      appliedDate: new Date().toISOString().split('T')[0]
    };
    setLeaves([...leaves, newLeave]);
  };

  const handleLeaveStatusUpdate = (leaveId, newStatus) => {
    setLeaves(leaves.map(leave => 
      leave.id === leaveId ? { ...leave, status: newStatus } : leave
    ));
  };

  if (!user) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <Router>
      <div className="App">
        <Header user={user} onLogout={handleLogout} />
        <main className="main-content">
          <div className="container">
            <Routes>
              <Route path="/" element={<Dashboard leaves={leaves} user={user} />} />
              <Route 
                path="/apply" 
                element={<LeaveForm onSubmit={handleLeaveSubmit} user={user} />} 
              />
              <Route 
                path="/leaves" 
                element={
                  <LeaveList 
                    leaves={leaves} 
                    user={user} 
                    onStatusUpdate={handleLeaveStatusUpdate} 
                  />
                } 
              />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </div>
        </main>
      </div>
    </Router>
  );
}

export default App;
