import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api, { FormSchema } from '../services/api';
import './FormList.css';

const FormList: React.FC = () => {
  const navigate = useNavigate();
  const [forms, setForms] = useState<FormSchema[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchForms();
  }, []);

  const fetchForms = async () => {
    try {
      const data = await api.getAllForms();
      setForms(data);
    } catch (err: any) {
      setError(`Error loading forms: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string, name: string) => {
    if (!window.confirm(`Are you sure you want to delete "${name}"?`)) {
      return;
    }

    try {
      await api.deleteForm(id);
      setForms(forms.filter(form => form._id !== id));
    } catch (err: any) {
      alert(`Error deleting form: ${err.message}`);
    }
  };

  const formatDate = (date: Date | undefined) => {
    if (!date) return 'N/A';
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (loading) {
    return (
      <div className="form-list-container">
        <div className="loading">Loading forms...</div>
      </div>
    );
  }

  return (
    <div className="form-list-container">
      <div className="form-list-header">
        <h1>Dynamic Form Builder</h1>
        <button onClick={() => navigate('/builder')} className="btn-primary">
          Create New Form
        </button>
      </div>

      {error && <div className="error-message">{error}</div>}

      {forms.length === 0 ? (
        <div className="empty-state">
          <h2>No forms created yet</h2>
          <p>Get started by creating your first dynamic form</p>
          <button onClick={() => navigate('/builder')} className="btn-primary">
            Create Your First Form
          </button>
        </div>
      ) : (
        <div className="forms-grid">
          {forms.map((form) => (
            <div key={form._id} className="form-card">
              <div className="form-card-header">
                <h3>{form.name}</h3>
                <div className="form-card-actions">
                  <button
                    onClick={() => navigate(`/form/${form._id}`)}
                    className="btn-icon"
                    title="View Form"
                  >
                    👁️
                  </button>
                  <button
                    onClick={() => navigate(`/builder/${form._id}`)}
                    className="btn-icon"
                    title="Edit Form"
                  >
                    ✏️
                  </button>
                  <button
                    onClick={() => navigate(`/submissions/${form._id}`)}
                    className="btn-icon"
                    title="View Submissions"
                  >
                    📊
                  </button>
                  <button
                    onClick={() => handleDelete(form._id!, form.name)}
                    className="btn-icon btn-delete"
                    title="Delete Form"
                  >
                    🗑️
                  </button>
                </div>
              </div>

              {form.description && (
                <p className="form-card-description">{form.description}</p>
              )}

              <div className="form-card-footer">
                <span className="form-card-date">
                  Created: {formatDate(form.createdAt)}
                </span>
                <span className="form-card-components">
                  {form.schema?.components?.length || 0} components
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default FormList;
