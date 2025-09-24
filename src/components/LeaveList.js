import React, { useState } from 'react';
import './LeaveComponents.css';

const LeaveList = ({ leaves, user, onStatusUpdate }) => {
  const [filter, setFilter] = useState('all');
  const [sortBy, setSortBy] = useState('appliedDate');
  const [sortOrder, setSortOrder] = useState('desc');

  // Filter leaves based on user role
  const userLeaves = user.role === 'admin' 
    ? leaves 
    : leaves.filter(leave => leave.employeeName === user.name);

  // Apply filters
  const filteredLeaves = userLeaves.filter(leave => {
    if (filter === 'all') return true;
    return leave.status === filter;
  });

  // Apply sorting
  const sortedLeaves = [...filteredLeaves].sort((a, b) => {
    let aValue = a[sortBy];
    let bValue = b[sortBy];

    // Handle date sorting
    if (sortBy.includes('Date')) {
      aValue = new Date(aValue);
      bValue = new Date(bValue);
    }

    if (sortOrder === 'asc') {
      return aValue > bValue ? 1 : -1;
    } else {
      return aValue < bValue ? 1 : -1;
    }
  });

  const handleStatusUpdate = (leaveId, newStatus) => {
    if (user.role === 'admin') {
      onStatusUpdate(leaveId, newStatus);
    }
  };

  const calculateDuration = (startDate, endDate) => {
    const start = new Date(startDate);
    const end = new Date(endDate);
    const timeDiff = end.getTime() - start.getTime();
    const daysDiff = Math.ceil(timeDiff / (1000 * 3600 * 24)) + 1;
    return daysDiff;
  };

  const getStatusBadgeClass = (status) => {
    switch (status) {
      case 'pending': return 'status-pending';
      case 'approved': return 'status-approved';
      case 'rejected': return 'status-rejected';
      default: return 'status-pending';
    }
  };

  return (
    <div className="leave-list-container">
      <div className="card">
        <div className="section-header">
          <h2 className="section-title">
            {user.role === 'admin' ? 'All Leave Applications' : 'My Leave Applications'}
          </h2>
        </div>

        {/* Filters and Controls */}
        <div className="list-controls">
          <div className="filter-group">
            <label htmlFor="filter" className="form-label">Filter by Status:</label>
            <select
              id="filter"
              className="form-control"
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
            >
              <option value="all">All Applications</option>
              <option value="pending">Pending</option>
              <option value="approved">Approved</option>
              <option value="rejected">Rejected</option>
            </select>
          </div>

          <div className="sort-group">
            <label htmlFor="sortBy" className="form-label">Sort by:</label>
            <select
              id="sortBy"
              className="form-control"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="appliedDate">Applied Date</option>
              <option value="startDate">Start Date</option>
              <option value="endDate">End Date</option>
              <option value="leaveType">Leave Type</option>
              <option value="status">Status</option>
            </select>
          </div>

          <div className="sort-order">
            <button
              className={`btn ${sortOrder === 'desc' ? 'btn-primary' : 'btn-secondary'}`}
              onClick={() => setSortOrder(sortOrder === 'desc' ? 'asc' : 'desc')}
            >
              {sortOrder === 'desc' ? '↓ Newest First' : '↑ Oldest First'}
            </button>
          </div>
        </div>

        {/* Leave Applications Table */}
        {sortedLeaves.length > 0 ? (
          <div className="table-container">
            <table className="table">
              <thead>
                <tr>
                  {user.role === 'admin' && <th>Employee</th>}
                  <th>Leave Type</th>
                  <th>Start Date</th>
                  <th>End Date</th>
                  <th>Duration</th>
                  <th>Applied Date</th>
                  <th>Status</th>
                  <th>Reason</th>
                  {user.role === 'admin' && <th>Actions</th>}
                </tr>
              </thead>
              <tbody>
                {sortedLeaves.map(leave => (
                  <tr key={leave.id}>
                    {user.role === 'admin' && (
                      <td>
                        <strong>{leave.employeeName}</strong>
                      </td>
                    )}
                    <td>{leave.leaveType}</td>
                    <td>{new Date(leave.startDate).toLocaleDateString()}</td>
                    <td>{new Date(leave.endDate).toLocaleDateString()}</td>
                    <td>
                      {calculateDuration(leave.startDate, leave.endDate)} day
                      {calculateDuration(leave.startDate, leave.endDate) !== 1 ? 's' : ''}
                    </td>
                    <td>{new Date(leave.appliedDate).toLocaleDateString()}</td>
                    <td>
                      <span className={`status-badge ${getStatusBadgeClass(leave.status)}`}>
                        {leave.status}
                      </span>
                    </td>
                    <td>
                      <div className="reason-cell" title={leave.reason}>
                        {leave.reason.length > 50 
                          ? `${leave.reason.substring(0, 50)}...` 
                          : leave.reason
                        }
                      </div>
                    </td>
                    {user.role === 'admin' && (
                      <td>
                        <div className="leave-actions">
                          {leave.status === 'pending' && (
                            <>
                              <button
                                className="btn btn-success"
                                onClick={() => handleStatusUpdate(leave.id, 'approved')}
                              >
                                Approve
                              </button>
                              <button
                                className="btn btn-danger"
                                onClick={() => handleStatusUpdate(leave.id, 'rejected')}
                              >
                                Reject
                              </button>
                            </>
                          )}
                          {leave.status !== 'pending' && (
                            <span className="action-disabled">
                              {leave.status === 'approved' ? 'Approved' : 'Rejected'}
                            </span>
                          )}
                        </div>
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="empty-state">
            <div className="empty-content">
              <h3>No leave applications found</h3>
              <p>
                {filter === 'all' 
                  ? 'No leave applications have been submitted yet.'
                  : `No ${filter} leave applications found.`
                }
              </p>
              {user.role !== 'admin' && filter === 'all' && (
                <a href="/apply" className="btn btn-primary">
                  Apply for Leave
                </a>
              )}
            </div>
          </div>
        )}

        {/* Summary Statistics */}
        {sortedLeaves.length > 0 && (
          <div className="list-summary">
            <div className="summary-stats">
              <span>
                Showing {sortedLeaves.length} of {userLeaves.length} applications
              </span>
              {filter !== 'all' && (
                <span className="filter-info">
                  (filtered by {filter})
                </span>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default LeaveList;
