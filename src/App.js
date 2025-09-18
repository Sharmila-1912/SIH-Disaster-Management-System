// // import logo from './logo.svg';
// // import './App.css';

// // function App() {
// //   return (
// //     <div className="App">
// //       <header className="App-header">
// //         <img src={logo} className="App-logo" alt="logo" />
// //         <p>
// //           Edit <code>src/App.js</code> and save to reload.
// //         </p>
// //         <a
// //           className="App-link"
// //           href="https://reactjs.org"
// //           target="_blank"
// //           rel="noopener noreferrer"
// //         >
// //           Learn React
// //         </a>
// //       </header>
// //     </div>
// //   );
// // }

// // export default App;



// import React from 'react';
// import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
// import Navbar from './components/Navbar';
// import HomePage from './components/HomePage';
// import PreDisaster from './components/PreDisaster';
// import DuringDisaster from './components/DuringDisaster';
// import PostDisaster from './components/PostDisaster';
// import ContactPage from './components/ContactPage';
// import AffectedDistricts from './components/AffectedDistricts';
// import VolunteerRegistrationForm from './components/VolunteerRegistrationForm';
// import ClothesDonationForm from './components/ClothesDonationForm';
// import DonateFood from './components/DonateFood';
// import DonateEssentialItems from './components/DonateEssentialItems';
// import Login from './components/Login';
// import DonatePage from './components/DonatePage';
// import PaymentPage from './components/PaymentPage';

// import PaymentGateway from './components/PaymentGateway';
// import Admin from './components/Admin';
// import YourNeeds from './components/YourNeeds'; 
// import 'bootstrap/dist/css/bootstrap.min.css';
// import 'bootstrap/dist/js/bootstrap.bundle.min.js';
// import Education from './components/Education'; 

// function App() {
//   return (
//     <Router>
//       <div>
//         <Navbar />
//         <Routes>
//           <Route path="/" element={<HomePage />} />
//           <Route path="/pre-disaster" element={<PreDisaster />} />
//           <Route path="/during-disaster" element={<DuringDisaster />} />
//           <Route path="/post-disaster" element={<PostDisaster />} />
//           <Route path="/contact" element={<ContactPage />} />
//           <Route path="/affected-districts" element={<AffectedDistricts />} />
//           <Route path="/volunteer-signup" element={<VolunteerRegistrationForm />} />
//           <Route path="/donate-clothes" element={<ClothesDonationForm />} />
//           <Route path="/donate-food" element={<DonateFood />} />
//           <Route path="/donate-essential-items" element={<DonateEssentialItems />} />
//           <Route path="/donate" element={<DonatePage />} /> 
//           <Route path="/admin-login" element={<Login />} />
//           <Route path="/payment" element={<PaymentPage />} />
//           <Route path="/payment-gateway" element={<PaymentGateway />}/>
//           <Route path="/admin" element={<Admin />} />
//           <Route path="/your-needs" element={<YourNeeds />} />
          
          
         
//           <Route path="/education" element={<Education />} />

//         </Routes>
//       </div>
//     </Router>
//   );
// }

// export default App;

// import React from 'react';
// import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
// import Navbar from './components/Navbar';
// import HomePage from './components/HomePage';
// import PreDisaster from './components/PreDisaster';
// import DuringDisaster from './components/DuringDisaster';
// import PostDisaster from './components/PostDisaster';
// import ContactPage from './components/ContactPage';
// import AffectedDistricts from './components/AffectedDistricts';
// import VolunteerRegistrationForm from './components/VolunteerRegistrationForm';
// import ClothesDonationForm from './components/ClothesDonationForm';
// import DonateFood from './components/DonateFood';
// import DonateEssentialItems from './components/DonateEssentialItems';
// import Login from './components/Login';
// import DonatePage from './components/DonatePage';
// import PaymentPage from './components/PaymentPage';
// import PaymentGateway from './components/PaymentGateway';
// import AdminPage from './components/Admin';
// import VolunteerList from './components/Volunteer-List'; // <-- NEW
// import YourNeeds from './components/YourNeeds'; 
// import Education from './components/Education'; 

// import 'bootstrap/dist/css/bootstrap.min.css';
// import 'bootstrap/dist/js/bootstrap.bundle.min.js';

// function App() {
//   return (
//     <Router>
//       <div>
//         <Navbar />
//         <Routes>
//           <Route path="/" element={<HomePage />} />
//           <Route path="/pre-disaster" element={<PreDisaster />} />
//           <Route path="/during-disaster" element={<DuringDisaster />} />
//           <Route path="/post-disaster" element={<PostDisaster />} />
//           <Route path="/contact" element={<ContactPage />} />
//           <Route path="/affected-districts" element={<AffectedDistricts />} />
//           <Route path="/volunteer-signup" element={<VolunteerRegistrationForm />} />
//           <Route path="/donate-clothes" element={<ClothesDonationForm />} />
//           <Route path="/donate-food" element={<DonateFood />} />
//           <Route path="/donate-essential-items" element={<DonateEssentialItems />} />
//           <Route path="/donate" element={<DonatePage />} /> 
//           <Route path="/admin-login" element={<Login />} />
//           <Route path="/payment" element={<PaymentPage />} />
//           <Route path="/payment-gateway" element={<PaymentGateway />} />
//           <Route path="/admin" element={<AdminPage />} />
//           <Route path="/volunteers" element={<VolunteerList />} /> {/* NEW */}
//           <Route path="/your-needs" element={<YourNeeds />} />
//           <Route path="/education" element={<Education />} />
//         </Routes>
//       </div>
//     </Router>
//   );
// }

// export default App;

import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar';
import HomePage from './components/HomePage';
import PreDisaster from './components/PreDisaster';
import DuringDisaster from './components/DuringDisaster';
import PostDisaster from './components/PostDisaster';
import ContactPage from './components/ContactPage';
import AffectedDistricts from './components/AffectedDistricts';
import VolunteerRegistrationForm from './components/VolunteerRegistrationForm';
import ClothesDonationForm from './components/ClothesDonationForm';
import DonateFood from './components/DonateFood';
import DonateEssentialItems from './components/DonateEssentialItems';
import Login from './components/Login';
import DonatePage from './components/DonatePage';
import PaymentPage from './components/PaymentPage';
import PaymentGateway from './components/PaymentGateway';
import AdminPage from './components/Admin';
import VolunteerList from './components/Volunteer-List';
import YourNeeds from './components/YourNeeds'; 
import Education from './components/Education'; 
import CounsellingSession from './components/CounsellingSession'; // ✅ Keep only this one
import MessageSystem from './components/MessageSystem'; // ✅ Newly added
import ManageInventory from './components/ManageInventory'; // ✅ Newly added
import FloodPredictor from './components/FloodPredictor';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

function App() {
  return (
    <Router>
      <div>
        <Navbar />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/pre-disaster" element={<PreDisaster />} />
          <Route path="/during-disaster" element={<DuringDisaster />} />
          <Route path="/post-disaster" element={<PostDisaster />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/affected-districts" element={<AffectedDistricts />} />
          <Route path="/volunteer-signup" element={<VolunteerRegistrationForm />} />
          <Route path="/donate-clothes" element={<ClothesDonationForm />} />
          <Route path="/donate-food" element={<DonateFood />} />
          <Route path="/donate-essential-items" element={<DonateEssentialItems />} />
          <Route path="/donate" element={<DonatePage />} /> 
          <Route path="/admin-login" element={<Login />} />
          <Route path="/payment" element={<PaymentPage />} />
          <Route path="/payment-gateway" element={<PaymentGateway />} />
          <Route path="/admin" element={<AdminPage />} />
          <Route path="/volunteers" element={<VolunteerList />} /> 
          <Route path="/your-needs" element={<YourNeeds />} />
          <Route path="/education" element={<Education />} />
          <Route path="/counselling" element={<CounsellingSession />} /> {/* ✅ Fixed */}
          <Route path="/messages" element={<MessageSystem />} /> {/* ✅ Newly added */}
          <Route path="/inventory" element={<ManageInventory />} /> {/* ✅ Newly added */}
          <Route path="/flood-predictor" element={<FloodPredictor />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;


