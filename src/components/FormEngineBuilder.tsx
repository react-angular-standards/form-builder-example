import React, { useState } from "react";
import { FormBuilder } from "@react-form-builder/designer";
import { builderViewWithCss } from "@react-form-builder/components-rsuite";
import { useNavigate } from "react-router-dom";
import api, { FormSchema } from "../services/api";
import "rsuite/dist/rsuite.min.css";
import "./FormBuilder.css";

interface FormEngineBuilderProps {
  existingForm?: FormSchema;
}

const FormEngineBuilder: React.FC<FormEngineBuilderProps> = ({
  existingForm,
}) => {
  const navigate = useNavigate();
  const [formName, setFormName] = useState(existingForm?.name || "");
  const [formDescription, setFormDescription] = useState(
    existingForm?.description || "",
  );
  const [isSaving, setIsSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [formSchema] = useState(existingForm?.schema || {});

  const handleSave = async () => {
    if (!formName.trim()) {
      setMessage("Please enter a form name");
      return;
    }

    if (!formSchema || Object.keys(formSchema).length === 0) {
      setMessage("Please add at least one component to the form");
      return;
    }

    setIsSaving(true);
    setMessage("");

    try {
      const formData: FormSchema = {
        name: formName,
        description: formDescription,
        schema: formSchema,
      };

      if (existingForm?._id) {
        await api.updateForm(existingForm._id, formData);
        setMessage("Form updated successfully!");
      } else {
        await api.createForm(formData);
        setMessage("Form saved successfully!");
      }

      setTimeout(() => {
        navigate("/");
      }, 1500);
    } catch (error: any) {
      setMessage("Error saving form: " + error.message);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="form-builder-container">
      <div className="form-builder-header">
        <h1>
          {existingForm
            ? "Edit Form (FormEngine)"
            : "Create New Form (FormEngine)"}
        </h1>
        <button onClick={() => navigate("/")} className="btn-secondary">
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

      <div className="survey-creator-wrapper" style={{ minHeight: "600px" }}>
        <FormBuilder view={builderViewWithCss} />
      </div>

      <div className="form-actions">
        <button
          onClick={handleSave}
          disabled={isSaving}
          className="btn-primary"
        >
          {isSaving ? "Saving..." : existingForm ? "Update Form" : "Save Form"}
        </button>
        {message && (
          <div
            className={
              "message " + (message.includes("Error") ? "error" : "success")
            }
          >
            {message}
          </div>
        )}
      </div>
    </div>
  );
};

export default FormEngineBuilder;
