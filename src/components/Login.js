import React, { useState } from 'react';
import './Login.css';

const Login = ({ onLogin }) => {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Simple authentication logic (in real app, this would be API call)
    const users = {
      'admin@company.com': { name: 'Admin User', role: 'admin', email: 'admin@company.com' },
      'john@company.com': { name: 'John Doe', role: 'employee', email: 'john@company.com' },
      'jane@company.com': { name: 'Jane Smith', role: 'employee', email: 'jane@company.com' }
    };

    if (users[formData.email] && formData.password === 'password') {
      onLogin(users[formData.email]);
    } else {
      setError('Invalid email or password');
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="login-header">
          <h1>Leave Management System</h1>
          <p>Sign in to manage your leave applications</p>
        </div>
        
        <form onSubmit={handleSubmit} className="login-form">
          {error && (
            <div className="alert alert-error">
              {error}
            </div>
          )}
          
          <div className="form-group">
            <label htmlFor="email" className="form-label">Email Address</label>
            <input
              type="email"
              id="email"
              name="email"
              className="form-control"
              value={formData.email}
              onChange={handleChange}
              required
              placeholder="Enter your email"
            />
          </div>

          <div className="form-group">
            <label htmlFor="password" className="form-label">Password</label>
            <input
              type="password"
              id="password"
              name="password"
              className="form-control"
              value={formData.password}
              onChange={handleChange}
              required
              placeholder="Enter your password"
            />
          </div>

          <button type="submit" className="btn btn-primary login-btn">
            Sign In
          </button>
        </form>

        <div className="login-help">
          <h3>Demo Credentials:</h3>
          <div className="demo-accounts">
            <div className="demo-account">
              <strong>Admin:</strong> admin@company.com / password
            </div>
            <div className="demo-account">
              <strong>Employee:</strong> john@company.com / password
            </div>
            <div className="demo-account">
              <strong>Employee:</strong> jane@company.com / password
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
