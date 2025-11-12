import React, { useState } from 'react';
import { SurveyCreatorComponent, SurveyCreator } from 'survey-creator-react';
import { useNavigate } from 'react-router-dom';
import api, { FormSchema } from '../services/api';
import 'survey-core/survey-core.min.css';
import 'survey-creator-core/survey-creator-core.min.css';
import './FormBuilder.css';

interface FormBuilderProps {
  existingForm?: FormSchema;
}

const FormBuilder: React.FC<FormBuilderProps> = ({ existingForm }) => {
  const navigate = useNavigate();
  const [formName, setFormName] = useState(existingForm?.name || '');
  const [formDescription, setFormDescription] = useState(existingForm?.description || '');
  const [isSaving, setIsSaving] = useState(false);
  const [message, setMessage] = useState('');

  const creatorOptions = {
    showLogicTab: true,
    isAutoSave: false
  };

  const creator = new SurveyCreator(creatorOptions);
  
  if (existingForm?.schema) {
    creator.text = JSON.stringify(existingForm.schema);
  }

  const handleSave = async () => {
    if (!formName.trim()) {
      setMessage('Please enter a form name');
      return;
    }

    const formSchema = JSON.parse(creator.text);
    
    if (!formSchema.pages || formSchema.pages.length === 0 || 
        !formSchema.pages[0].elements || formSchema.pages[0].elements.length === 0) {
      setMessage('Please add at least one component to the form');
      return;
    }

    setIsSaving(true);
    setMessage('');

    try {
      const formData: FormSchema = {
        name: formName,
        description: formDescription,
        schema: formSchema
      };

      if (existingForm?._id) {
        await api.updateForm(existingForm._id, formData);
        setMessage('Form updated successfully!');
      } else {
        await api.createForm(formData);
        setMessage('Form saved successfully!');
      }

      setTimeout(() => {
        navigate('/');
      }, 1500);
    } catch (error: any) {
      setMessage('Error saving form: ' + error.message);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="form-builder-container">
      <div className="form-builder-header">
        <h1>{existingForm ? 'Edit Form' : 'Create New Form'}</h1>
        <button onClick={() => navigate('/')} className="btn-secondary">
          Back to List
        </button>
      </div>

      <div className="form-metadata">
        <div className="form-group">
          <label htmlFor="formName">Form Name</label>
          <input
            id="formName"
            type="text"
            value={formName}
            onChange={(e) => setFormName(e.target.value)}
            placeholder="Enter form name"
            className="form-input"
          />
        </div>

        <div className="form-group">
          <label htmlFor="formDescription">Form Description</label>
          <textarea
            id="formDescription"
            value={formDescription}
            onChange={(e) => setFormDescription(e.target.value)}
            placeholder="Enter form description"
            className="form-textarea"
            rows={3}
          />
        </div>
      </div>

      <div className="survey-creator-wrapper">
        <SurveyCreatorComponent creator={creator} />
      </div>

      <div className="form-actions">
        <button onClick={handleSave} disabled={isSaving} className="btn-primary">
          {isSaving ? 'Saving...' : existingForm ? 'Update Form' : 'Save Form'}
        </button>
        {message && <div className={'message ' + (message.includes('Error') ? 'error' : 'success')}>{message}</div>}
      </div>
    </div>
  );
};

export default FormBuilder;
