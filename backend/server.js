const dns = require('dns'); dns.setDefaultResultOrder('ipv4first');
const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');

// Load environment variables
dotenv.config();

// Connect to the shared cloud database
connectDB();

const app = express();

// Regular Middleware Configurations
app.use(cors());
app.use(express.json()); // Allows backend to parse JSON data sent by frontend

// Basic Test Route
app.get('/', (req, res) => {
    res.send('Providence E-commerce API is active and running smoothly...');
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});