import React, { createContext, useState, useEffect } from 'react';

export const FormContext = createContext();

export const FormProvider = ({ children }) => {
  // Load initial data from localStorage or use empty defaults
  const [formData, setFormData] = useState(() => {
    const savedData = localStorage.getItem('admissionFormData');
    return savedData ? JSON.parse(savedData) : {
      fullName: '',
      email: '',
      phone: '',
      dob: '',
      course: '',
      schoolName: '',
      shift: '',
      idProof: null
    };
  });

  // Save to localStorage whenever formData changes
  useEffect(() => {
    localStorage.setItem('admissionFormData', JSON.stringify(formData));
  }, [formData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const resetForm = () => {
    localStorage.removeItem('admissionFormData');
    setFormData({
      fullName: '', email: '', phone: '', dob: '',
      course: '', schoolName: '', shift: '', idProof: null
    });
  };

  return (
    <FormContext.Provider value={{ formData, handleChange, setFormData, resetForm }}>
      {children}
    </FormContext.Provider>
  );
};