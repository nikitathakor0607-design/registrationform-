import React, { useContext, useState } from 'react';
import { FormContext } from '../context/FormContext';
import CustomInput from '../components/CustomInput';
import { REGEX } from '../utils/regexRules';
import '../styles/PersonalInfo.css';

const PersonalInfo = () => {
  const { formData, handleChange } = useContext(FormContext);
  const [errors, setErrors] = useState({});

  const handleBlur = (e) => {
    const { name, value } = e.target;
    let error = "";
    
    if (name === 'fullName' && !REGEX.NAME.test(value)) error = "Enter 3-50 alphabetic characters.";
    if (name === 'email' && !REGEX.EMAIL.test(value)) error = "Please enter a valid email address.";
    if (name === 'phone' && !REGEX.PHONE.test(value)) error = "Phone must be 10 digits.";

    setErrors(prev => ({ ...prev, [name]: error }));
  };

  return (
    <div className="personal-info-container">
      <div className="section-header">
        <h2>Personal Details</h2>
        <p>Enter your basic information as per your official documents.</p>
      </div>

      <div className="input-grid">
        <div className="full-width">
          <CustomInput 
            label="Full Name" name="fullName" value={formData.fullName} 
            onChange={handleChange} onBlur={handleBlur} error={errors.fullName} 
            placeholder="John Doe" required
          />
        </div>

        <CustomInput 
          label="Email Address" type="email" name="email" value={formData.email} 
          onChange={handleChange} onBlur={handleBlur} error={errors.email} 
          placeholder="john@example.com"
        />

        <CustomInput 
          label="Phone Number" type="tel" name="phone" value={formData.phone} 
          onChange={handleChange} onBlur={handleBlur} error={errors.phone} 
          placeholder="9876543210"
        />

        <CustomInput 
          label="Date of Birth" type="date" name="dob" value={formData.dob} 
          onChange={handleChange}
        />
      </div>
    </div>
  );
};

export default PersonalInfo;