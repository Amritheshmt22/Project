// URL Routing

const http = require('http');
const server = http.createServer((req, res) => {
    if(req.url === '/'){
        res.writeHead(200, {'Content-Type': 'text/html'});
        res.write("<h1>Welcome to the Home Page</h1>");
        res.write("<p>This is the home page of our simple Node.js server.</p>");
        res.end();
    }

    else if(req.url === '/about'){
        res.writeHead(200, {'Content-Type': 'text/html'});
        res.write("<h1>About Us</h1>");
        res.write("<p>This page provides information about our company.</p>");
        res.end();
    }

    else if(req.url === '/contact'){
        res.writeHead(200, {'Content-Type': 'text/html'});
        res.write("<h1>Contact Us</h1>");
        res.write("<p>You can contact us at contact@example.com.</p>");
        res.end();
    }
});

server.listen(3000, () => {
    console.log('Server is running on http://localhost:3000');
})