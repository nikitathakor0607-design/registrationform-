import React, { useContext } from 'react';
import { FormContext } from '../context/FormContext';
import '../styles/AcademicInfo.css';

const AcademicInfo = () => {
  const { formData, handleChange } = useContext(FormContext);

  return (
    <div className="academic-container">
      <h2>Academic Details</h2>
      <p>Please provide your previous educational background.</p>

      {/* Select Tag for Course */}
      <div className="form-group">
        <label>Select Course</label>
        <select name="course" value={formData.course} onChange={handleChange}>
          <option value="Computer Science">Computer Science</option>
          <option value="Mechanical Engineering">Mechanical Engineering</option>
          <option value="Business Administration">Business Administration</option>
          <option value="Arts & Design">Arts & Design</option>
        </select>
      </div>

      {/* Radio Buttons for Shift */}
      <div className="radio-section">
        <label>Preferred Shift:</label>
        <div className="radio-group">
          <label>
            <input type="radio" name="shift" value="Morning" 
              checked={formData.shift === 'Morning'} onChange={handleChange} /> Morning
          </label>
          <label>
            <input type="radio" name="shift" value="Evening" 
              checked={formData.shift === 'Evening'} onChange={handleChange} /> Evening
          </label>
        </div>
      </div>

      {/* Textarea for Achievements/Details */}
      <div className="form-group">
        <label>Previous School & Achievements</label>
        <textarea 
          name="achievements" 
          placeholder="List your school name and any awards..."
          value={formData.achievements} 
          onChange={handleChange}
        ></textarea>
      </div>
    </div>
  );
};

export default AcademicInfo;