
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI, {
    dbName: "dbDigitalBusiness"
})
.then(() => {
    console.log("MongoDB connected successfully");
})
.catch((error) => {
    console.log("MongoDB connection failed", error);
});

// Contact Route
const contactRoute = require('./route/contactRoute');
app.use('/api', contactRoute);

// Blog Route
const blogRoute = require('./route/blogRoute');
app.use('/api', blogRoute);

// Service Route
const serviceRoute = require('./route/serviceRoute');
app.use('/api', serviceRoute);

// Login Route
const loginRoute = require('./route/loginRoute');
app.use('/api', loginRoute);

// Dashboard Route
const dashboardRoute = require('./route/dashboardRoute');
app.use('/api/dashboard', dashboardRoute);

// Server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
