import React from 'react';
import Navbar from './components/Navbar';
import AdmissionForm from './pages/AdmissionForm';

// Notice we don't need to import CSS here because 
// global.css was imported in index.js
const App = () => {
  return (
    <div className="app-container">
      {/* Navbar stays fixed at the top */}
      <Navbar />
      
      {/* The Main multi-step logic happens here */}
      <main className="main-layout">
        <AdmissionForm />
      </main>
    </div>
  );
};

export default App;