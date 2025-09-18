// const express = require('express');
// const mongoose = require('mongoose');
// const bodyParser = require('body-parser');
// const multer = require('multer');
// const path = require('path');
// const cors = require('cors');

// const app = express();
// const PORT = process.env.PORT || 5009;

// // Middleware
// app.use(bodyParser.json());
// app.use(bodyParser.urlencoded({ extended: true }));
// app.use(cors());
// app.use('/uploads', express.static(path.join(__dirname, 'uploads'))); // Serve static files

// // MongoDB connection
// mongoose.connect('mongodb://localhost:27017/YourNeeds', {
//   useNewUrlParser: true,
//   useUnifiedTopology: true,
// })
// .then(() => {
//   console.log('Connected to MongoDB');
// })
// .catch((err) => {
//   console.error('Error connecting to MongoDB:', err.message);
// });

// // Define Schema
// const yourNeedsSchema = new mongoose.Schema({
//   name: { type: String, required: true },
//   address: { type: String, required: true },
//   identityProof: { type: String, required: true }, // Store file path
//   comments: { type: String, required: true },
// });

// const YourNeeds = mongoose.model('YourNeeds', yourNeedsSchema);

// // Multer setup for file uploads
// const storage = multer.diskStorage({
//   destination: function (req, file, cb) {
//     cb(null, 'uploads/');
//   },
//   filename: function (req, file, cb) {
//     cb(null, Date.now() + path.extname(file.originalname)); // Unique file name
//   },
// });

// const upload = multer({ storage: storage });

// // Route to handle form submission
// app.post('/submit-form', upload.single('identityProof'), (req, res) => {
//   const { name, address, comments } = req.body;
//   const identityProof = req.file ? req.file.filename : null; // Handle file upload

//   const newNeed = new YourNeeds({
//     name,
//     address,
//     identityProof,
//     comments,
//   });

//   newNeed.save()
//     .then(() => res.json({ success: true, message: 'Form submitted successfully' }))
//     .catch((err) => {
//       console.error('Error saving to database:', err.message);
//       res.status(500).json({ success: false, message: err.message });
//     });
// });

// // Route to fetch all needs
// app.get('/api/yourneeds', async (req, res) => {
//   try {
//     const needs = await YourNeeds.find(); // Fetch all records from the 'yourneeds' collection
//     res.json(needs); // Send the records as JSON response
//   } catch (err) {
//     res.status(500).json({ message: 'Error fetching needs from database', error: err.message });
//   }
// });

// // Start the server
// app.listen(PORT, () => {
//   console.log(`Server is running on http://localhost:${PORT}`);
// });


const express = require('express');
const mongoose = require('mongoose');
const multer = require('multer');
const path = require('path');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 5009;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors({ origin: 'http://localhost:3000' }));
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// MongoDB connection
mongoose.connect('mongodb://localhost:27017/YourNeeds', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('✅ Connected to MongoDB'))
.catch((err) => console.error('❌ Error connecting to MongoDB:', err.message));

// Schema
const yourNeedsSchema = new mongoose.Schema({
  name: { type: String, required: true },
  address: { type: String, required: true },
  identityProof: { type: String, required: true }, // Store file path
  comments: { type: String, required: true },
});

const YourNeeds = mongoose.model('YourNeeds', yourNeedsSchema);

// Multer setup
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, 'uploads/'),
  filename: (req, file, cb) => cb(null, Date.now() + path.extname(file.originalname)),
});

const upload = multer({ storage });

// Route to handle form submission
app.post('/submit-form', upload.single('identityProof'), async (req, res) => {
  try {
    const { name, address, comments } = req.body;
    const identityProof = req.file ? `/uploads/${req.file.filename}` : null;

    const newNeed = new YourNeeds({ name, address, identityProof, comments });
    await newNeed.save();

    res.json({ success: true, message: 'Form submitted successfully' });
  } catch (err) {
    console.error('❌ Error saving to DB:', err.message);
    res.status(500).json({ success: false, message: err.message });
  }
});

// Fetch all needs
app.get('/api/yourneeds', async (req, res) => {
  try {
    const needs = await YourNeeds.find();
    res.json(needs);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching needs', error: err.message });
  }
});

app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});

