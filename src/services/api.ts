// LocalStorage-based API (No backend required)

export interface FormSchema {
  _id?: string;
  name: string;
  description?: string;
  schema: any;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface FormSubmission {
  _id?: string;
  formId: string;
  data: any;
  submittedAt?: Date;
}

// Helper functions for localStorage
const FORMS_KEY = "dynamic_forms";
const SUBMISSIONS_KEY = "form_submissions";

const generateId = () => {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
};

const getForms = (): FormSchema[] => {
  const forms = localStorage.getItem(FORMS_KEY);
  return forms ? JSON.parse(forms) : [];
};

const saveForms = (forms: FormSchema[]) => {
  localStorage.setItem(FORMS_KEY, JSON.stringify(forms));
};

const getSubmissions = (): FormSubmission[] => {
  const submissions = localStorage.getItem(SUBMISSIONS_KEY);
  return submissions ? JSON.parse(submissions) : [];
};

const saveSubmissions = (submissions: FormSubmission[]) => {
  localStorage.setItem(SUBMISSIONS_KEY, JSON.stringify(submissions));
};

// Simulate async behavior with small delay
const delay = (ms: number = 300) =>
  new Promise((resolve) => setTimeout(resolve, ms));

const api = {
  // Form CRUD operations
  getAllForms: async (): Promise<FormSchema[]> => {
    await delay();
    return getForms();
  },

  getFormById: async (id: string): Promise<FormSchema> => {
    await delay();
    const forms = getForms();
    const form = forms.find((f) => f._id === id);
    if (!form) {
      throw new Error("Form not found");
    }
    return form;
  },

  createForm: async (form: FormSchema): Promise<FormSchema> => {
    await delay();
    const forms = getForms();
    const newForm: FormSchema = {
      ...form,
      _id: generateId(),
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    forms.push(newForm);
    saveForms(forms);
    return newForm;
  },

  updateForm: async (
    id: string,
    formUpdate: Partial<FormSchema>,
  ): Promise<FormSchema> => {
    await delay();
    const forms = getForms();
    const index = forms.findIndex((f) => f._id === id);
    if (index === -1) {
      throw new Error("Form not found");
    }
    forms[index] = {
      ...forms[index],
      ...formUpdate,
      _id: id,
      updatedAt: new Date(),
    };
    saveForms(forms);
    return forms[index];
  },

  deleteForm: async (id: string): Promise<void> => {
    await delay();
    const forms = getForms();
    const filteredForms = forms.filter((f) => f._id !== id);
    saveForms(filteredForms);

    // Also delete related submissions
    const submissions = getSubmissions();
    const filteredSubmissions = submissions.filter((s) => s.formId !== id);
    saveSubmissions(filteredSubmissions);
  },

  // Form submission operations
  submitForm: async (formId: string, data: any): Promise<FormSubmission> => {
    await delay();
    const submissions = getSubmissions();
    const newSubmission: FormSubmission = {
      _id: generateId(),
      formId,
      data,
      submittedAt: new Date(),
    };
    submissions.push(newSubmission);
    saveSubmissions(submissions);
    return newSubmission;
  },

  getFormSubmissions: async (formId: string): Promise<FormSubmission[]> => {
    await delay();
    const submissions = getSubmissions();
    return submissions.filter((s) => s.formId === formId);
  },
};

export default api;
