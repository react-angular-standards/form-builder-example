import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import FormEngineBuilder from '../components/FormEngineBuilder';
import api, { FormSchema } from '../services/api';

const FormEngineBuilderPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [form, setForm] = useState<FormSchema | undefined>(undefined);
  const [loading, setLoading] = useState(!!id);
  const [error, setError] = useState('');

  useEffect(() => {
    if (id) {
      const fetchForm = async () => {
        try {
          const formData = await api.getFormById(id);
          setForm(formData);
        } catch (err: any) {
          setError(`Error loading form: ${err.message}`);
        } finally {
          setLoading(false);
        }
      };
      fetchForm();
    }
  }, [id]);

  if (loading) {
    return <div style={{ padding: '40px', textAlign: 'center' }}>Loading form...</div>;
  }

  if (error) {
    return <div style={{ padding: '40px', textAlign: 'center', color: 'red' }}>{error}</div>;
  }

  return <FormEngineBuilder existingForm={form} />;
};

export default FormEngineBuilderPage;
