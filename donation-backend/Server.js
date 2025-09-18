// // // backend/server.js
// // const express = require('express');
// // const mongoose = require('mongoose');
// // const cors = require('cors');
// // const bodyParser = require('body-parser');

// // const app = express();
// // app.use(cors());
// // app.use(bodyParser.json());

// // // ✅ MongoDB connection
// // mongoose.connect('mongodb://127.0.0.1:27017/volunteerDB', {
// //   useNewUrlParser: true,
// //   useUnifiedTopology: true,
// // })
// // .then(() => console.log('✅ Connected to MongoDB'))
// // .catch((err) => console.error('❌ MongoDB connection error:', err));

// // // ✅ Schema
// // const volunteerSchema = new mongoose.Schema({
// //   name: String,
// //   email: String,
// //   phone: String,
// //   age: Number,
// //   gender: String,
// //   availability: String,
// //   locationPreference: String,
// //   state: String,
// //   district: String,
// // }, { timestamps: true });

// // const Volunteer = mongoose.model('Volunteer', volunteerSchema);

// // // ✅ Routes
// // app.post('/api/volunteers', async (req, res) => {
// //   try {
// //     const volunteer = new Volunteer(req.body);
// //     await volunteer.save();
// //     res.status(201).json({ message: 'Volunteer registered successfully!' });
// //   } catch (error) {
// //     console.error(error);
// //     res.status(500).json({ message: 'Server error' });
// //   }
// // });

// // app.get('/api/volunteers', async (req, res) => {
// //   try {
// //     const volunteers = await Volunteer.find();
// //     res.json(volunteers);
// //   } catch (error) {
// //     res.status(500).json({ message: 'Error fetching volunteers' });
// //   }
// // });

// // // ✅ Start server
// // const PORT = 5000;
// // app.listen(PORT, () => {
// //   console.log(`🚀 Server running on http://localhost:${PORT}`);
// // });

// // backend/server.js
// const express = require('express');
// const mongoose = require('mongoose');
// const cors = require('cors');
// const bodyParser = require('body-parser');

// const app = express();
// app.use(cors());
// app.use(bodyParser.json());

// // ✅ MongoDB connection
// mongoose.connect('mongodb://127.0.0.1:27017/volunteerDB', {
//   useNewUrlParser: true,
//   useUnifiedTopology: true,
// })
// .then(() => console.log('✅ Connected to MongoDB'))
// .catch((err) => console.error('❌ MongoDB connection error:', err));

// // ✅ Schema
// const volunteerSchema = new mongoose.Schema({
//   name: String,
//   email: String,
//   phone: String,
//   age: Number,
//   gender: String,
//   availability: String,
//   locationPreference: String,
//   state: String,
//   district: String,
// }, { timestamps: true });

// const Volunteer = mongoose.model('Volunteer', volunteerSchema);

// // ✅ Routes
// app.post('/api/volunteers', async (req, res) => {
//   try {
//     const volunteer = new Volunteer(req.body);
//     await volunteer.save();
//     res.status(201).json({ message: 'Volunteer registered successfully!' });
//   } catch (error) {
//     console.error(error);
//     res.status(500).json({ message: 'Server error' });
//   }
// });

// app.get('/api/volunteers', async (req, res) => {
//   try {
//     const volunteers = await Volunteer.find();
//     res.json(volunteers);
//   } catch (error) {
//     res.status(500).json({ message: 'Error fetching volunteers' });
//   }
// });

// // ✅ Start server
// const PORT = 5000;
// app.listen(PORT, () => {
//   console.log(`🚀 Server running on http://localhost:${PORT}`);
// });


const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const bodyParser = require("body-parser");

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());

// MongoDB Connection
mongoose.connect("mongodb://127.0.0.1:27017/volunteerDB", {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log("✅ MongoDB Connected"))
.catch(err => console.error("❌ MongoDB Error:", err));

// Volunteer Schema
const volunteerSchema = new mongoose.Schema({
  name: String,
  email: String,
  phone: String,
  age: Number,
  gender: String,
  availability: String,
  locationPreference: String,
  state: String,
  district: String,
});

const Volunteer = mongoose.model("Volunteer", volunteerSchema);

// Routes
app.post("/api/volunteers", async (req, res) => {
  try {
    const newVolunteer = new Volunteer(req.body);
    await newVolunteer.save();
    res.status(201).json({ message: "Volunteer registered successfully!" });
  } catch (error) {
    res.status(500).json({ error: "Error saving volunteer" });
  }
});

app.get("/api/volunteers", async (req, res) => {
  try {
    const volunteers = await Volunteer.find();
    res.json(volunteers);
  } catch (error) {
    res.status(500).json({ error: "Error fetching volunteers" });
  }
});

// Start Server
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
