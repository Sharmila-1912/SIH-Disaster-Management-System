// import React, { useEffect, useState } from 'react';
// import 'bootstrap/dist/css/bootstrap.min.css';
// import { Modal, Button } from 'react-bootstrap';

// function VolunteerList() {
//   const [volunteers, setVolunteers] = useState([]);
//   const [selectedVolunteer, setSelectedVolunteer] = useState(null);
//   const [showModal, setShowModal] = useState(false);

//   useEffect(() => {
//     const fetchVolunteers = async () => {
//       try {
//         const response = await fetch('http://localhost:5000/api/volunteers');
//         const data = await response.json();
//         setVolunteers(data);
//       } catch (error) {
//         console.error('Error fetching volunteers:', error);
//       }
//     };

//     fetchVolunteers();
//   }, []);

//   const handleShow = (volunteer) => {
//     setSelectedVolunteer(volunteer);
//     setShowModal(true);
//   };

//   const handleClose = () => {
//     setShowModal(false);
//     setSelectedVolunteer(null);
//   };

//   return (
//     <div className="container mt-5">
//       <h2 className="mb-4 text-center">Registered Volunteers</h2>
//       {volunteers.length === 0 ? (
//         <p className="text-center">No volunteers found.</p>
//       ) : (
//         <table className="table table-striped table-bordered">
//           <thead className="table-dark">
//             <tr>
//               <th>Name</th>
//               <th>Email</th>
//               <th>Phone</th>
//               <th>Action</th>
//             </tr>
//           </thead>
//           <tbody>
//             {volunteers.map((volunteer) => (
//               <tr key={volunteer._id}>
//                 <td>{volunteer.name}</td>
//                 <td>{volunteer.email}</td>
//                 <td>{volunteer.phone}</td>
//                 <td>
//                   <button
//                     className="btn btn-info btn-sm"
//                     onClick={() => handleShow(volunteer)}
//                   >
//                     View Details
//                   </button>
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       )}

//       {/* Modal for Volunteer Details */}
//       <Modal show={showModal} onHide={handleClose} centered>
//         <Modal.Header closeButton>
//           <Modal.Title>Volunteer Details</Modal.Title>
//         </Modal.Header>
//         <Modal.Body>
//           {selectedVolunteer && (
//             <>
//               <p><strong>Name:</strong> {selectedVolunteer.name}</p>
//               <p><strong>Email:</strong> {selectedVolunteer.email}</p>
//               <p><strong>Phone:</strong> {selectedVolunteer.phone}</p>
//               <p><strong>Age:</strong> {selectedVolunteer.age}</p>
//               <p><strong>Gender:</strong> {selectedVolunteer.gender}</p>
//               <p><strong>Availability:</strong> {selectedVolunteer.availability}</p>
//               <p><strong>Location Preference:</strong> {selectedVolunteer.locationPreference}</p>
//               <p><strong>State:</strong> {selectedVolunteer.state}</p>
//               <p><strong>District:</strong> {selectedVolunteer.district}</p>
//               <p><strong>Registered At:</strong> {new Date(selectedVolunteer.registeredAt).toLocaleString()}</p>
//             </>
//           )}
//         </Modal.Body>
//         <Modal.Footer>
//           <Button variant="secondary" onClick={handleClose}>
//             Close
//           </Button>
//         </Modal.Footer>
//       </Modal>
//     </div>
//   );
// }

// export default VolunteerList;



import React, { useState, useEffect } from "react";

function VolunteerList() {
  const [volunteers, setVolunteers] = useState([]);

  useEffect(() => {
    const fetchVolunteers = async () => {
      try {
        const response = await fetch("http://localhost:5000/api/volunteers");
        const data = await response.json();
        setVolunteers(data);
      } catch (error) {
        console.error("Error fetching volunteers:", error);
      }
    };

    fetchVolunteers();
  }, []);

  return (
    <div className="container mt-4">
      <h2 className="text-center mb-3">Registered Volunteers</h2>
      {volunteers.length === 0 ? (
        <p className="text-center">No volunteers found.</p>
      ) : (
        <table className="table table-bordered table-striped">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Age</th>
              <th>Gender</th>
              <th>Availability</th>
              <th>Location</th>
              <th>State</th>
              <th>District</th>
            </tr>
          </thead>
          <tbody>
            {volunteers.map((volunteer) => (
              <tr key={volunteer._id}>
                <td>{volunteer.name}</td>
                <td>{volunteer.email}</td>
                <td>{volunteer.phone}</td>
                <td>{volunteer.age}</td>
                <td>{volunteer.gender}</td>
                <td>{volunteer.availability}</td>
                <td>{volunteer.locationPreference}</td>
                <td>{volunteer.state}</td>
                <td>{volunteer.district}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default VolunteerList;
