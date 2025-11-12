import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api, { FormSubmission, FormSchema } from '../services/api';
import './FormSubmissions.css';

const FormSubmissions: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [form, setForm] = useState<FormSchema | null>(null);
  const [submissions, setSubmissions] = useState<FormSubmission[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      if (!id) {
        setError('Form ID is missing');
        setLoading(false);
        return;
      }

      try {
        const [formData, submissionsData] = await Promise.all([
          api.getFormById(id),
          api.getFormSubmissions(id)
        ]);
        setForm(formData);
        setSubmissions(submissionsData);
      } catch (err: any) {
        setError(`Error loading submissions: ${err.message}`);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [id]);

  const formatDate = (date: Date | undefined) => {
    if (!date) return 'N/A';
    return new Date(date).toLocaleString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const renderValue = (value: any): string => {
    if (value === null || value === undefined) return 'N/A';
    if (typeof value === 'object') return JSON.stringify(value, null, 2);
    return String(value);
  };

  if (loading) {
    return (
      <div className="submissions-container">
        <div className="loading">Loading submissions...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="submissions-container">
        <div className="error-message">{error}</div>
        <button onClick={() => navigate('/')} className="btn-secondary">
          Back to Forms
        </button>
      </div>
    );
  }

  return (
    <div className="submissions-container">
      <div className="submissions-header">
        <div>
          <h1>Submissions for: {form?.name}</h1>
          <p className="submissions-count">Total submissions: {submissions.length}</p>
        </div>
        <button onClick={() => navigate('/')} className="btn-secondary">
          Back to Forms
        </button>
      </div>

      {submissions.length === 0 ? (
        <div className="empty-state">
          <h2>No submissions yet</h2>
          <p>This form hasn't received any submissions</p>
          <button onClick={() => navigate(`/form/${id}`)} className="btn-primary">
            Fill Out Form
          </button>
        </div>
      ) : (
        <div className="submissions-list">
          {submissions.map((submission, index) => (
            <div key={submission._id} className="submission-card">
              <div className="submission-header">
                <h3>Submission #{submissions.length - index}</h3>
                <span className="submission-date">
                  {formatDate(submission.submittedAt)}
                </span>
              </div>
              <div className="submission-data">
                {Object.entries(submission.data).map(([key, value]) => (
                  <div key={key} className="submission-field">
                    <strong className="field-label">{key}:</strong>
                    <span className="field-value">{renderValue(value)}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default FormSubmissions;
