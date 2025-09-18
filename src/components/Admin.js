// // import React from 'react';
// // import { useNavigate } from 'react-router-dom';
// // import 'bootstrap/dist/css/bootstrap.min.css';

// // function AdminPage() {
// //   const navigate = useNavigate();

// //   const handleNavigate = (path) => {
// //     navigate(path);
// //   };

// //   return (
// //     <div className="container mt-5">
// //       <div className="row">
// //         {/* Message System Card */}
// //         <div className="col-md-6">
// //           <div className="card">
// //             <div className="card-body">
// //               <h5 className="card-title">Message System</h5>
// //               <p className="card-text">
// //                 This section allows you to manage messages sent to and from the users.
// //               </p>
// //               <button
// //                 className="btn btn-primary"
// //                 onClick={() => handleNavigate('/message-system')} // Navigate to Message System component
// //               >
// //                 Go to Message System
// //               </button>
// //             </div>
// //           </div>
// //         </div>

// //         {/* Manage Donate Section Card */}
// //         <div className="col-md-6">
// //           <div className="card">
// //             <div className="card-body">
// //               <h5 className="card-title">Manage Donations</h5>
// //               <p className="card-text">
// //                 Here you can manage the donation system and keep track of available items.
// //               </p>
// //               <button
// //                 className="btn btn-primary"
// //                 onClick={() => handleNavigate('/manage-donations')} // Navigate to ManageDonations component
// //               >
// //                 Manage Donations
// //               </button>
// //             </div>
// //           </div>
// //         </div>
// //       </div>
// //     </div>
// //   );
// // }

// // export default AdminPage;



// import React from 'react';
// import { useNavigate } from 'react-router-dom';
// import 'bootstrap/dist/css/bootstrap.min.css';

// function AdminPage() {
//   const navigate = useNavigate();

//   const handleNavigate = (path) => {
//     navigate(path);
//   };

//   return (
//     <div className="container mt-5">
//       <h2 className="mb-4 text-center">Admin Dashboard</h2>
//       <div className="row g-4">
//         {/* Message System */}
//         <div className="col-md-4">
//           <div className="card shadow">
//             <div className="card-body text-center">
//               <h5 className="card-title">Message System</h5>
//               <p className="card-text">
//                 Manage messages sent to and from the users.
//               </p>
//               <button
//                 className="btn btn-primary"
//                 onClick={() => handleNavigate('/message-system')}
//               >
//                 Go to Message System
//               </button>
//             </div>
//           </div>
//         </div>

//         {/* Manage Donations */}
//         <div className="col-md-4">
//           <div className="card shadow">
//             <div className="card-body text-center">
//               <h5 className="card-title">Manage Donations</h5>
//               <p className="card-text">
//                 Track and manage all donation activities.
//               </p>
//               <button
//                 className="btn btn-primary"
//                 onClick={() => handleNavigate('/manage-donations')}
//               >
//                 Manage Donations
//               </button>
//             </div>
//           </div>
//         </div>

//         {/* Manage Volunteers */}
//         <div className="col-md-4">
//           <div className="card shadow">
//             <div className="card-body text-center">
//               <h5 className="card-title">Manage Volunteers</h5>
//               <p className="card-text">
//                 View and manage all registered volunteers.
//               </p>
//               <button
//                 className="btn btn-primary"
//                 onClick={() => handleNavigate('/volunteers')}
//               >
//                 View Volunteers
//               </button>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default AdminPage;



// src/AdminPage.js
import React from 'react';
import { useNavigate } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';

function AdminPage() {
  const navigate = useNavigate();

  const handleNavigate = (path) => {
    navigate(path);
  };

  return (
    <div className="container mt-5">
      <h2 className="mb-4 text-center">Admin Dashboard</h2>
      <div className="row g-4">
        
        {/* Message System */}
        <div className="col-md-4">
          <div className="card shadow">
            <div className="card-body text-center">
              <h5 className="card-title">Message System</h5>
              <p className="card-text">Manage messages sent to and from the users.</p>
              <button className="btn btn-primary" onClick={() => handleNavigate('/message-system')}>
                Go to Message System
              </button>
            </div>
          </div>
        </div>

        {/* Manage Donations */}
        <div className="col-md-4">
          <div className="card shadow">
            <div className="card-body text-center">
              <h5 className="card-title">Manage Donations</h5>
              <p className="card-text">Track and manage all donation activities.</p>
              <button className="btn btn-primary" onClick={() => handleNavigate('/manage-donations')}>
                Manage Donations
              </button>
            </div>
          </div>
        </div>

        {/* Manage Volunteers */}
        <div className="col-md-4">
          <div className="card shadow">
            <div className="card-body text-center">
              <h5 className="card-title">Manage Volunteers</h5>
              <p className="card-text">View and manage all registered volunteers.</p>
              <button className="btn btn-primary" onClick={() => handleNavigate('/volunteers')}>
                View Volunteers
              </button>
              <br /><br />
              <button className="btn btn-success" onClick={() => handleNavigate('/register-volunteer')}>
                Register Volunteer
              </button>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

export default AdminPage;
