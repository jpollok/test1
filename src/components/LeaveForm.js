import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './LeaveComponents.css';

const LeaveForm = ({ onSubmit, user }) => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    employeeName: user.name,
    leaveType: '',
    startDate: '',
    endDate: '',
    reason: ''
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');

  const leaveTypes = [
    'Annual Leave',
    'Sick Leave',
    'Personal Leave',
    'Maternity Leave',
    'Paternity Leave',
    'Emergency Leave',
    'Study Leave'
  ];

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    // Clear error for this field
    if (errors[e.target.name]) {
      setErrors({
        ...errors,
        [e.target.name]: ''
      });
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.leaveType) {
      newErrors.leaveType = 'Please select a leave type';
    }

    if (!formData.startDate) {
      newErrors.startDate = 'Please select a start date';
    }

    if (!formData.endDate) {
      newErrors.endDate = 'Please select an end date';
    }

    if (formData.startDate && formData.endDate) {
      const startDate = new Date(formData.startDate);
      const endDate = new Date(formData.endDate);
      const today = new Date();
      today.setHours(0, 0, 0, 0);

      if (startDate < today) {
        newErrors.startDate = 'Start date cannot be in the past';
      }

      if (endDate < startDate) {
        newErrors.endDate = 'End date cannot be before start date';
      }
    }

    if (!formData.reason.trim()) {
      newErrors.reason = 'Please provide a reason for leave';
    } else if (formData.reason.trim().length < 10) {
      newErrors.reason = 'Reason must be at least 10 characters long';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const calculateDays = () => {
    if (formData.startDate && formData.endDate) {
      const startDate = new Date(formData.startDate);
      const endDate = new Date(formData.endDate);
      const timeDiff = endDate.getTime() - startDate.getTime();
      const daysDiff = Math.ceil(timeDiff / (1000 * 3600 * 24)) + 1;
      return daysDiff > 0 ? daysDiff : 0;
    }
    return 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    
    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      onSubmit(formData);
      setSuccessMessage('Leave application submitted successfully!');
      
      // Reset form
      setFormData({
        employeeName: user.name,
        leaveType: '',
        startDate: '',
        endDate: '',
        reason: ''
      });

      // Redirect to dashboard after success
      setTimeout(() => {
        navigate('/');
      }, 2000);
      
    } catch (error) {
      console.error('Error submitting leave application:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const days = calculateDays();

  return (
    <div className="leave-form-container">
      <div className="card">
        <div className="section-header">
          <h2 className="section-title">Apply for Leave</h2>
        </div>

        {successMessage && (
          <div className="alert alert-success">
            {successMessage}
          </div>
        )}

        <form onSubmit={handleSubmit} className="leave-form">
          <div className="form-group">
            <label htmlFor="employeeName" className="form-label">Employee Name</label>
            <input
              type="text"
              id="employeeName"
              name="employeeName"
              className="form-control"
              value={formData.employeeName}
              disabled
            />
          </div>

          <div className="form-group">
            <label htmlFor="leaveType" className="form-label">Leave Type *</label>
            <select
              id="leaveType"
              name="leaveType"
              className={`form-control ${errors.leaveType ? 'error' : ''}`}
              value={formData.leaveType}
              onChange={handleChange}
              required
            >
              <option value="">Select leave type</option>
              {leaveTypes.map(type => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>
            {errors.leaveType && (
              <div className="error-message">{errors.leaveType}</div>
            )}
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="startDate" className="form-label">Start Date *</label>
              <input
                type="date"
                id="startDate"
                name="startDate"
                className={`form-control ${errors.startDate ? 'error' : ''}`}
                value={formData.startDate}
                onChange={handleChange}
                min={new Date().toISOString().split('T')[0]}
                required
              />
              {errors.startDate && (
                <div className="error-message">{errors.startDate}</div>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="endDate" className="form-label">End Date *</label>
              <input
                type="date"
                id="endDate"
                name="endDate"
                className={`form-control ${errors.endDate ? 'error' : ''}`}
                value={formData.endDate}
                onChange={handleChange}
                min={formData.startDate || new Date().toISOString().split('T')[0]}
                required
              />
              {errors.endDate && (
                <div className="error-message">{errors.endDate}</div>
              )}
            </div>
          </div>

          {days > 0 && (
            <div className="leave-duration">
              <div className="duration-info">
                <strong>Duration: {days} day{days !== 1 ? 's' : ''}</strong>
              </div>
            </div>
          )}

          <div className="form-group">
            <label htmlFor="reason" className="form-label">Reason for Leave *</label>
            <textarea
              id="reason"
              name="reason"
              className={`form-control ${errors.reason ? 'error' : ''}`}
              value={formData.reason}
              onChange={handleChange}
              rows="4"
              placeholder="Please provide a detailed reason for your leave request..."
              required
            />
            {errors.reason && (
              <div className="error-message">{errors.reason}</div>
            )}
            <div className="character-count">
              {formData.reason.length} characters
            </div>
          </div>

          <div className="form-actions">
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => navigate('/')}
              disabled={isSubmitting}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn btn-primary"
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Submitting...' : 'Submit Application'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default LeaveForm;
