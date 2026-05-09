const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();

// Middleware
app.use(express.json());
app.use(cors());
app.use(express.static(__dirname));

// MongoDB connect
mongoose.connect("mongodb://127.0.0.1:27017/sr_royal")
.then(() => console.log("MongoDB Connected ✅"))
.catch(err => console.log(err));

// Schema
const ContactSchema = new mongoose.Schema({
  name: String,
  email: String,
  message: String
});

const Contact = mongoose.model("Contact", ContactSchema);

// API route
app.post("/contact", async (req, res) => {
  try {
    const newData = new Contact(req.body);
    await newData.save();
    res.send("Data Saved ");
  } catch (err) {
    res.status(500).send("Error ");
  }
});

// Server start
app.listen(5000, () => {
  console.log("Server running on http://localhost:5000 ");
});