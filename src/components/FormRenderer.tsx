import React, { useState, useEffect } from 'react';
import { Survey } from 'survey-react-ui';
import { Model } from 'survey-core';
import { useParams, useNavigate } from 'react-router-dom';
import api, { FormSchema } from '../services/api';
import 'survey-core/survey-core.min.css';
import './FormRenderer.css';

const FormRenderer: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [form, setForm] = useState<FormSchema | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [submitMessage, setSubmitMessage] = useState('');

  useEffect(() => {
    const fetchForm = async () => {
      if (!id) {
        setError('Form ID is missing');
        setLoading(false);
        return;
      }

      try {
        const formData = await api.getFormById(id);
        setForm(formData);
      } catch (err: any) {
        setError('Error loading form: ' + err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchForm();
  }, [id]);

  const handleComplete = async (survey: Model) => {
    if (!id) return;

    try {
      await api.submitForm(id, survey.data);
      setSubmitMessage('Form submitted successfully!');
      setTimeout(() => window.location.reload(), 2000);
    } catch (err: any) {
      setSubmitMessage('Error submitting form: ' + err.message);
    }
  };

  if (loading) {
    return <div className="form-renderer-container"><div className="loading">Loading form...</div></div>;
  }

  if (error || !form) {
    return (
      <div className="form-renderer-container">
        <div className="error-message">{error || 'Form not found'}</div>
        <button onClick={() => navigate('/')} className="btn-secondary">Back to Forms</button>
      </div>
    );
  }

  const survey = new Model(form.schema);
  survey.onComplete.add(handleComplete);

  return (
    <div className="form-renderer-container">
      <div className="form-renderer-header">
        <div>
          <h1>{form.name}</h1>
          {form.description && <p className="form-description">{form.description}</p>}
        </div>
        <button onClick={() => navigate('/')} className="btn-secondary">Back to Forms</button>
      </div>

      <div className="form-renderer-wrapper">
        <Survey model={survey} />
      </div>

      {submitMessage && (
        <div className={'submit-message ' + (submitMessage.includes('Error') ? 'error' : 'success')}>
          {submitMessage}
        </div>
      )}
    </div>
  );
};

export default FormRenderer;
