import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import PersonalInfo from './PersonalInfo';
import AcademicInfo from './AcademicInfo';
import DocumentUpload from './DocumentUpload';
import SuccessPage from './SuccessPage';
import '../styles/AdmissionForm.css';

const AdmissionForm = () => {
  const [step, setStep] = useState(() => {
    const savedStep = localStorage.getItem('currentStep');
    return savedStep ? parseInt(savedStep) : 1;
  });

  useEffect(() => {
    localStorage.setItem('currentStep', step);
  }, [step]);

  const progress = (step / 3) * 100;

  // Animation Variants for smooth sliding
  const variants = {
    initial: { opacity: 0, x: 20 },
    animate: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: -20 },
  };

  return (
    <div className="admission-wrapper">
      <motion.div 
        initial={{ opacity: 0, y: 20 }} 
        animate={{ opacity: 1, y: 0 }}
        className="form-container"
      >
        {step <= 3 && (
          <header className="form-header">
            <span className="step-indicator">Step 0{step}</span>
            <h2 className="luxury-text">Admission Portal</h2>
            <div className="progress-container">
              <motion.div 
                className="progress-bar" 
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.8, ease: "circOut" }}
              />
            </div>
          </header>
        )}

        <div className="form-content">
          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              variants={variants}
              initial="initial"
              animate="animate"
              exit="exit"
              transition={{ duration: 0.4, ease: "easeInOut" }}
            >
              {step === 1 && <PersonalInfo />}
              {step === 2 && <AcademicInfo />}
              {step === 3 && <DocumentUpload />}
              {step === 4 && <SuccessPage setStep={setStep} />}
            </motion.div>
          </AnimatePresence>
        </div>

        {step <= 3 && (
          <footer className="form-footer">
            <div className="footer-left">
              {step > 1 && (
                <button className="btn-nav btn-prev" onClick={() => setStep(s => s - 1)}>
                  ← Previous
                </button>
              )}
            </div>
            <div className="footer-right">
              <button 
                className={`btn-nav ${step === 3 ? 'btn-submit' : 'btn-next'}`} 
                onClick={() => setStep(s => s + 1)}
              >
                {step === 3 ? 'Submit Application' : 'Continue →'}
              </button>
            </div>
          </footer>
        )}
      </motion.div>
    </div>
  );
};

export default AdmissionForm;