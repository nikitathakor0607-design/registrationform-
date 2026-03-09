import React from 'react';
import '../styles/CustomSelect.css';

const CustomSelect = ({ label, options, ...props }) => {
  return (
    <div className="custom-select-group">
      <label className="custom-label">{label}</label>
      <select className="custom-select" {...props}>
        {options.map((opt, index) => (
          <option key={index} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  );
};

export default CustomSelect;