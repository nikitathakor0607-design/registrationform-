import React from 'react';
import '../styles/CustomInput.css';

const CustomInput = ({ label, error, ...props }) => {
  return (
    <div className="custom-input-group">
      <label className="custom-label">{label}</label>
      <input 
        className={`custom-input ${error ? 'input-error' : ''}`} 
        {...props} 
      />
      {error && <span className="error-msg">{error}</span>}
    </div>
  );
};

export default CustomInput;