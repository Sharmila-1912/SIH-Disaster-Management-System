// import React, { useState } from 'react';

// const CounsellingSession = () => {
//   const [formData, setFormData] = useState({
//     name: '',
//     address: '',
//     phoneNumber: '',
//     email: '',
//     issue: ''
//   });

//   const [errors, setErrors] = useState({});
//   const [isSubmitted, setIsSubmitted] = useState(false);

//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   const validateForm = () => {
//     let formErrors = {};
//     if (!formData.name.trim()) formErrors.name = 'Name is required';
//     if (!formData.address.trim()) formErrors.address = 'Address is required';
//     if (!/^\d{10}$/.test(formData.phoneNumber))
//       formErrors.phoneNumber = 'Phone number must be 10 digits';
//     if (!/^[a-zA-Z0-9._%+-]+@gmail\.com$/.test(formData.email))
//       formErrors.email = 'Email must be a valid Gmail address';
//     if (!formData.issue.trim()) formErrors.issue = 'Issue description is required';
//     return formErrors;
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     const formValidationErrors = validateForm();
//     if (Object.keys(formValidationErrors).length === 0) {
//       try {
//         const response = await fetch('http://localhost:5060/save-session', {
//           method: 'POST',
//           headers: { 'Content-Type': 'application/json' },
//           body: JSON.stringify(formData),
//         });

//         const data = await response.json();
//         console.log('Server Response:', data);

//         if (!response.ok) throw new Error(data.message || 'Failed to save');

//         setIsSubmitted(true);
//         setFormData({ name: '', address: '', phoneNumber: '', email: '', issue: '' });
//         setErrors({});
//       } catch (error) {
//         console.error(error);
//         alert('Something went wrong while saving data!');
//       }
//     } else {
//       setErrors(formValidationErrors);
//       setIsSubmitted(false);
//     }
//   };

//   return (
//     <div style={{ maxWidth: '600px', margin: '0 auto', padding: '20px', textAlign: 'center' }}>
//       <h1>Counselling Session</h1>
//       <p>Please fill out the form to request a counselling session.</p>
//       {isSubmitted && <p style={{ color: 'green' }}>✅ Form Submitted & Saved!</p>}

//       <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
//         <input type="text" name="name" placeholder="Your Name" value={formData.name} onChange={handleChange} />
//         {errors.name && <p style={{ color: 'red' }}>{errors.name}</p>}

//         <input type="text" name="address" placeholder="Your Address" value={formData.address} onChange={handleChange} />
//         {errors.address && <p style={{ color: 'red' }}>{errors.address}</p>}

//         <input type="tel" name="phoneNumber" placeholder="Phone Number" value={formData.phoneNumber} onChange={handleChange} />
//         {errors.phoneNumber && <p style={{ color: 'red' }}>{errors.phoneNumber}</p>}

//         <input type="email" name="email" placeholder="Gmail Address" value={formData.email} onChange={handleChange} />
//         {errors.email && <p style={{ color: 'red' }}>{errors.email}</p>}

//         <textarea name="issue" placeholder="Describe your issue" value={formData.issue} onChange={handleChange} />
//         {errors.issue && <p style={{ color: 'red' }}>{errors.issue}</p>}

//         <button type="submit" style={{ backgroundColor: '#007bff', color: '#fff', padding: '10px' }}>
//           Submit Request
//         </button>
//       </form>
//     </div>
//   );
// };

// export default CounsellingSession;

import React, { useState } from "react";
import axios from "axios";

const CounsellingPage = () => {
  const [formData, setFormData] = useState({
    name: "",
    address: "",
    phoneNumber: "",
    email: "",
    issue: "",
  });

  const [errors, setErrors] = useState({});
  const [successMessage, setSuccessMessage] = useState("");

  // Handle input change
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Form validation
  const validate = () => {
    let tempErrors = {};
    if (!formData.name) tempErrors.name = "Name is required";
    if (!formData.address) tempErrors.address = "Address is required";
    if (!formData.phoneNumber) tempErrors.phoneNumber = "Phone number is required";
    if (!formData.email) tempErrors.email = "Email is required";
    if (!formData.issue) tempErrors.issue = "Issue is required";
    return tempErrors;
  };

  // Handle form submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    try {
      const response = await axios.post("http://localhost:5010/api/counselling", formData);
      if (response.data.success) {
        setSuccessMessage("Form submitted successfully!");
        setFormData({ name: "", address: "", phoneNumber: "", email: "", issue: "" });
        setErrors({});
      }
    } catch (error) {
      console.error("Error submitting form:", error);
    }
  };

  return (
    <div className="container mt-5">
      <div className="card shadow p-4" style={{ maxWidth: "600px", margin: "auto" }}>
        <h2 className="text-center mb-4">Counselling Form</h2>

        {successMessage && <div className="alert alert-success text-center">{successMessage}</div>}

        <form onSubmit={handleSubmit}>
          {/* Name */}
          <div className="mb-3">
            <label className="form-label">Name</label>
            <input
              type="text"
              className={`form-control ${errors.name ? "is-invalid" : ""}`}
              name="name"
              value={formData.name}
              onChange={handleChange}
            />
            {errors.name && <div className="invalid-feedback">{errors.name}</div>}
          </div>

          {/* Address */}
          <div className="mb-3">
            <label className="form-label">Address</label>
            <input
              type="text"
              className={`form-control ${errors.address ? "is-invalid" : ""}`}
              name="address"
              value={formData.address}
              onChange={handleChange}
            />
            {errors.address && <div className="invalid-feedback">{errors.address}</div>}
          </div>

          {/* Phone Number */}
          <div className="mb-3">
            <label className="form-label">Phone Number</label>
            <input
              type="text"
              className={`form-control ${errors.phoneNumber ? "is-invalid" : ""}`}
              name="phoneNumber"
              value={formData.phoneNumber}
              onChange={handleChange}
            />
            {errors.phoneNumber && <div className="invalid-feedback">{errors.phoneNumber}</div>}
          </div>

          {/* Email */}
          <div className="mb-3">
            <label className="form-label">Email</label>
            <input
              type="email"
              className={`form-control ${errors.email ? "is-invalid" : ""}`}
              name="email"
              value={formData.email}
              onChange={handleChange}
            />
            {errors.email && <div className="invalid-feedback">{errors.email}</div>}
          </div>

          {/* Issue */}
          <div className="mb-3">
            <label className="form-label">Issue</label>
            <textarea
              className={`form-control ${errors.issue ? "is-invalid" : ""}`}
              name="issue"
              value={formData.issue}
              onChange={handleChange}
            />
            {errors.issue && <div className="invalid-feedback">{errors.issue}</div>}
          </div>

          {/* Submit Button */}
          <div className="text-center">
            <button type="submit" className="btn btn-primary px-4">
              Submit
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CounsellingPage;
