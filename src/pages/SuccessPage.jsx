import React, { useContext } from 'react';
import { motion } from 'framer-motion';
import { FormContext } from '../context/FormContext';
import '../styles/SuccessPage.css';

const SuccessPage = ({ setStep }) => {
  const { formData, resetForm } = useContext(FormContext);

  const handleGoHome = () => {
    localStorage.removeItem('currentStep');
    resetForm();
    setStep(1);
  };

  return (
    <motion.div 
      className="success-wrapper"
      initial={{ scale: 0.9, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 0.2, duration: 0.5 }}
    >
      <div className="receipt-container" id="printable-receipt">
        <div className="receipt-border">
          <div className="receipt-header">
            <h1 className="luxury-text">Official Receipt</h1>
            <p className="serial-no">ID: {Math.random().toString(36).substr(2, 9).toUpperCase()}</p>
          </div>

          <div className="receipt-body">
             <div className="info-row"><span>Student:</span> <strong>{formData.fullName}</strong></div>
             <div className="info-row"><span>Course:</span> <strong>{formData.course}</strong></div>
          </div>

          <div className="receipt-footer">
            <div className="sig-line">Registrar Office</div>
            <img src="https://cdn-icons-png.flaticon.com/512/241/241528.png" className="qr-code" alt="QR" />
          </div>
        </div>
      </div>

      <div className="action-buttons no-print">
        <motion.button 
          whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
          className="btn-download" onClick={() => window.print()}
        >
          Download PDF
        </motion.button>
        <motion.button 
          whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
          className="btn-home" onClick={handleGoHome}
        >
          Return Home
        </motion.button>
      </div>
    </motion.div>
  );
};

export default SuccessPage;