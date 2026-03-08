import { useState, useEffect } from 'react';
import './App.css';
import { registerNewCustomerTools, unregisterNewCustomerTools } from './webMcp';
import type { Customer } from './types/Customer';

declare global {
  interface Window {
    setNewCustomerFormData?: (data: Customer) => void;
  }
}

function App() {
  const [formData, setFormData] = useState({
    name: '',
    address: '',
    provider: '',
    policyNumber: '',
  });

  const [showModal, setShowModal] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    setShowModal(true);
  };

  useEffect(() => {
    registerNewCustomerTools();

    window.setNewCustomerFormData = (data) => {
      setFormData(data);
    };

    return () => {
      unregisterNewCustomerTools();
      delete window.setNewCustomerFormData;
    };
  }, []);

  const closeModal = () => {
    setShowModal(false);
  };

  return (
    <div className="form-container">
      <h1>Pot Consolidation Form</h1>
      <form onSubmit={handleSubmit} className="policy-form">
        <div className="form-group">
          <label htmlFor="name">Name:</label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter your name"
          />
        </div>

        <div className="form-group">
          <label htmlFor="address">Address:</label>
          <input
            type="text"
            id="address"
            name="address"
            value={formData.address}
            onChange={handleChange}
            placeholder="Enter your address"
          />
        </div>

        <div className="form-group">
          <label htmlFor="provider">Provider:</label>
          <input
            type="text"
            id="provider"
            name="provider"
            value={formData.provider}
            onChange={handleChange}
            placeholder="Enter Pension provider"
          />
        </div>

        <div className="form-group">
          <label htmlFor="policyNumber">Policy Number:</label>
          <input
            type="text"
            id="policyNumber"
            name="policyNumber"
            value={formData.policyNumber}
            onChange={handleChange}
            placeholder="Enter policy number"
          />
        </div>

        <button type="submit" className="submit-btn">
          Submit
        </button>
      </form>

      {showModal && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <p className="modal-message">All your pension are belong to us</p>
            <button className="modal-close-btn" onClick={closeModal}>
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
