// Implement Middleware for Request Logging and Error Handling

const express = require('express');
const app = express();

// Middleware for JSON parsing
app.use(express.json());

// Request Logging Middleware
app.use((req, res, next) => {
    console.log(`${req.method} ${req.url}`);
    next();
});

// Sample route
app.get('/', (req, res) => {
    res.send('Home Page');
});

// Route to generate error
app.get('/error', (req, res) => {
    const err = new Error('This is a test error!');
    next(err);
});

// Error Handling Middleware
app.use((err, req, res, next) => {
    console.error(err.message);
    res.status(500).json({ error: 'Something broke!' });
});

app.listen(3000, () => {
    console.log('Server is running on http://localhost:3000');
});