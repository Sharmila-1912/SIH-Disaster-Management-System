// // const express = require('express');
// // const mongoose = require('mongoose');
// // const cors = require('cors');

// // const app = express();

// // // Middleware to parse JSON
// // app.use(express.json());
// // app.use(cors());

// // // Connect to MongoDB
// // mongoose.connect('mongodb://localhost:27017/volunteerDB', {
// //     useNewUrlParser: true,
// //     useUnifiedTopology: true
// // }).then(() => {
// //     console.log('Connected to MongoDB');
// // }).catch(err => {
// //     console.error('Error connecting to MongoDB', err);
// // });

// // // Define the session schema
// // const sessionSchema = new mongoose.Schema({
// //     name: String,
// //     address: String,
// //     phoneNumber: String,
// //     email: String,
// //     issue: String,
// //     status: { type: String, default: 'pending' },
// //     doctorName: { type: String, default: '' }
// // });

// // // Create the model
// // const Session = mongoose.model('Session', sessionSchema);

// // // Route to fetch all pending sessions
// // app.get('/api/sessions', async (req, res) => {
// //     try {
// //         const sessions = await Session.find({ status: 'pending' });
// //         res.status(200).json(sessions);
// //     } catch (error) {
// //         res.status(500).json({ message: 'Error fetching sessions', error });
// //     }
// // });

// // app.post('/api/sessions', async (req, res) => {
// //     console.log('Received data:', req.body);
// //     const { name, address, phoneNumber, email, issue } = req.body;

// //     const newSession = new Session({
// //         name,
// //         address,
// //         phoneNumber,
// //         email,
// //         issue
// //     });

// //     try {
// //         const savedSession = await newSession.save();
// //         console.log('Session saved:', savedSession);
// //         res.status(201).json(savedSession);
// //     } catch (error) {
// //         console.error('Error saving session:', error);
// //         res.status(500).json({ message: 'Error creating session', error });
// //     }
// // });


// // // Route to create a new session
// // app.post('/api/sessions', async (req, res) => {
// //     const { name, address, phoneNumber, email, issue } = req.body;

// //     const newSession = new Session({
// //         name,
// //         address,
// //         phoneNumber,
// //         email,
// //         issue
// //     });

// //     try {
// //         const savedSession = await newSession.save();
// //         res.status(201).json(savedSession);
// //     } catch (error) {
// //         res.status(500).json({ message: 'Error creating session', error });
// //     }
// // });

// // // Start the server
// // const PORT = process.env.PORT || 5060;
// // app.listen(PORT, () => {
// //     console.log(`Server running on port ${PORT}`);
// // });



// const express = require('express');
// const mongoose = require('mongoose');
// const cors = require('cors');

// const app = express();

// // Middleware
// app.use(express.json());
// app.use(cors({ origin: '*' }));

// // Connect to MongoDB
// mongoose.connect('mongodb://localhost:27017/volunteerDB', {
//   useNewUrlParser: true,
//   useUnifiedTopology: true
// })
// .then(() => console.log('✅ Connected to MongoDB'))
// .catch(err => console.error('❌ MongoDB Connection Error:', err));

// // Define Schema
// const sessionSchema = new mongoose.Schema({
//   name: String,
//   address: String,
//   phoneNumber: String,
//   email: String,
//   issue: String,
//   status: { type: String, default: 'pending' },
//   doctorName: { type: String, default: '' }
// });

// // Create Model
// const Session = mongoose.model('session', sessionSchema);

// // POST endpoint to save session
// app.post('/save-session', async (req, res) => {
//   console.log('📩 Received Data:', req.body);

//   try {
//     const newSession = new Session(req.body);
//     const savedSession = await newSession.save();
//     console.log('✅ Session Saved:', savedSession);
//     res.status(201).json({ message: 'Saved successfully', data: savedSession });
//   } catch (error) {
//     console.error('❌ Error Saving Session:', error);
//     res.status(500).json({ message: 'Failed to save session', error });
//   }
// });

// // Start Server
// const PORT = 5060;
// app.listen(PORT, () => {
//   console.log(`🚀 Server running on http://localhost:${PORT}`);
// });


require("dotenv").config();
const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const mongoose = require("mongoose");

const app = express();

// Middleware
app.use(cors());
app.use(bodyParser.json());

// Connect to MongoDB
mongoose
  .connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("✅ MongoDB connected successfully"))
  .catch((err) => console.error("❌ MongoDB connection error:", err));

// Create schema & model
const counsellingSchema = new mongoose.Schema({
  name: { type: String, required: true },
  address: { type: String, required: true },
  phoneNumber: { type: String, required: true },
  email: { type: String, required: true },
  issue: { type: String, required: true },
  date: { type: Date, default: Date.now },
});

const Counselling = mongoose.model("Counselling", counsellingSchema);

// POST route to save form data
app.post("/api/counselling", async (req, res) => {
  console.log("Form received:", req.body); // Debug log
  const { name, address, phoneNumber, email, issue } = req.body;

  if (!name || !address || !phoneNumber || !email || !issue) {
    return res.status(400).json({
      success: false,
      message: "All fields are required",
    });
  }

  try {
    const submission = new Counselling({
      name,
      address,
      phoneNumber,
      email,
      issue,
    });
    const saved = await submission.save();
    console.log("Saved to MongoDB:", saved); // Debug log
    res.json({ success: true, message: "Form submitted successfully" });
  } catch (error) {
    console.error("Error saving to MongoDB:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
});

// GET route to fetch all submissions
app.get("/api/counselling", async (req, res) => {
  try {
    const submissions = await Counselling.find();
    res.json(submissions);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

// Start server
const PORT = process.env.PORT || 5010;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
