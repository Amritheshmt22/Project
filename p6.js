//  Develop a basic Express.js application with multiple routes

const express = require('express');
const app = express();

app.get('/', (req, res) => {
    res.send('<h1>Welcome to the Home Page</h1><p>This is the home page of our simple Express.js server.</p>')
})

app.get('/about', (req, res) => {
    res.send('<h1>About Us</h1><p>This page provides information about our company.</p>')
})

app.get('/contact', (req, res) => {
    res.send('<h1>Contact Us</h1><p>You can contact us at contact@example.com</p>')
})

// API Route (JSON Response)
app.get("/api/data", (req, res) => {
    const data = {
        message: "Hello, this is your API response!",
        timestamp: new Date()
    };
    res.json(data);
});

app.listen(3000, () => {
    console.log('Server is running on http://localhost:3000')
})