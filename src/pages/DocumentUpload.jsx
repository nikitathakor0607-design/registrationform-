import React, { useContext } from 'react';
import { FormContext } from '../context/FormContext';
import '../styles/DocumentUpload.css';

const DocumentUpload = () => {
  const { formData, handleChange, handleFileChange } = useContext(FormContext);

  return (
    <div className="upload-container">
      <img src="https://cdn-icons-png.flaticon.com/512/338/338910.png" alt="Upload Icon" className="section-icon" />
      <h2>Final Step: Documents</h2>

      {/* File Input Tag */}
      <div className="upload-box">
        <label>Upload High School Transcript (PDF/JPG)</label>
        <input 
          type="file" 
          name="idProof" 
          accept=".pdf,.jpg,.png" 
          onChange={handleFileChange} 
        />
        <p className="file-hint">Max size: 2MB</p>
      </div>

      {/* Checkbox Tag */}
      <div className="checkbox-section">
        <div className="checkbox-item">
          <input 
            type="checkbox" 
            id="terms" 
            name="termsAgreed" 
            checked={formData.termsAgreed} 
            onChange={handleChange} 
            required 
          />
          <label htmlFor="terms">I agree to the University Terms and Conditions</label>
        </div>

        <div className="checkbox-item">
          <input 
            type="checkbox" 
            id="news" 
            name="newsletter" 
            checked={formData.newsletter} 
            onChange={handleChange} 
          />
          <label htmlFor="news">Subscribe to campus newsletter</label>
        </div>
      </div>
    </div>
  );
};

export default DocumentUpload;