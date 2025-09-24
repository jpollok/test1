import React from 'react';
import { Link } from 'react-router-dom';

const Dashboard = ({ leaves, user }) => {
  const userLeaves = leaves.filter(leave => 
    user.role === 'admin' || leave.employeeName === user.name
  );

  const stats = {
    total: userLeaves.length,
    pending: userLeaves.filter(leave => leave.status === 'pending').length,
    approved: userLeaves.filter(leave => leave.status === 'approved').length,
    rejected: userLeaves.filter(leave => leave.status === 'rejected').length
  };

  const recentLeaves = userLeaves.slice(0, 5);

  return (
    <div className="dashboard">
      <div className="welcome-section">
        <h1 className="welcome-title">Welcome back, {user.name}!</h1>
        <p className="welcome-subtitle">
          {user.role === 'admin' 
            ? 'Manage employee leave requests and approvals' 
            : 'Track your leave applications and balance'
          }
        </p>
        <div className="quick-actions">
          <Link to="/apply" className="btn btn-primary">
            Apply for Leave
          </Link>
          <Link to="/leaves" className="btn btn-secondary">
            View All Leaves
          </Link>
        </div>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-number">{stats.total}</div>
          <div className="stat-label">Total Applications</div>
        </div>
        <div className="stat-card pending">
          <div className="stat-number">{stats.pending}</div>
          <div className="stat-label">Pending Approval</div>
        </div>
        <div className="stat-card approved">
          <div className="stat-number">{stats.approved}</div>
          <div className="stat-label">Approved</div>
        </div>
        <div className="stat-card rejected">
          <div className="stat-number">{stats.rejected}</div>
          <div className="stat-label">Rejected</div>
        </div>
      </div>

      {recentLeaves.length > 0 && (
        <div className="recent-leaves">
          <div className="section-header">
            <h2 className="section-title">Recent Leave Applications</h2>
          </div>
          <div className="table-container">
            <table className="table">
              <thead>
                <tr>
                  <th>Employee</th>
                  <th>Leave Type</th>
                  <th>Start Date</th>
                  <th>End Date</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {recentLeaves.map(leave => (
                  <tr key={leave.id}>
                    <td>{leave.employeeName}</td>
                    <td>{leave.leaveType}</td>
                    <td>{new Date(leave.startDate).toLocaleDateString()}</td>
                    <td>{new Date(leave.endDate).toLocaleDateString()}</td>
                    <td>
                      <span className={`status-badge status-${leave.status}`}>
                        {leave.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {recentLeaves.length === 0 && (
        <div className="card">
          <div style={{ textAlign: 'center', padding: '40px' }}>
            <h3>No leave applications yet</h3>
            <p>Get started by applying for your first leave.</p>
            <Link to="/apply" className="btn btn-primary" style={{ marginTop: '15px' }}>
              Apply for Leave
            </Link>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
