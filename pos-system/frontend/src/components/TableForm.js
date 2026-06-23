import React, { useState } from 'react';
import { tableAPI } from '../services/tableService';
import '../styles/TableForm.css';

const TableForm = ({ table = null, onSave, onCancel }) => {
  const [formData, setFormData] = useState({
    tableNumber: table?.tableNumber || '',
    capacity: table?.capacity || '',
  });

  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const submitData = {
        tableNumber: parseInt(formData.tableNumber),
        capacity: parseInt(formData.capacity),
      };

      await tableAPI.createTable(submitData);
      onSave();
      setFormData({ tableNumber: '', capacity: '' });
    } catch (err) {
      setError(err.response?.data?.message || 'Error saving table');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="table-form">
      <h3>{table ? 'Edit Table' : 'Create Table'}</h3>
      {error && <div className="error-message">{error}</div>}
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="tableNumber">Table Number *</label>
          <input
            type="number"
            id="tableNumber"
            name="tableNumber"
            value={formData.tableNumber}
            onChange={handleChange}
            required
            min="1"
            placeholder="e.g., 1"
          />
        </div>

        <div className="form-group">
          <label htmlFor="capacity">Capacity *</label>
          <input
            type="number"
            id="capacity"
            name="capacity"
            value={formData.capacity}
            onChange={handleChange}
            required
            min="1"
            max="12"
            placeholder="e.g., 4"
          />
        </div>

        <div className="form-actions">
          <button type="submit" disabled={loading}>
            {loading ? 'Saving...' : 'Create Table'}
          </button>
          <button type="button" onClick={onCancel}>
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default TableForm;
