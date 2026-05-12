// Demonstrate file operations (read, write, append) using Node.js File System module.

const fs = require('fs');

// File Writing
fs.writeFile('sample.txt', 'This is a sample text file created using Node.js', (err) => {
    if(err) throw err;
    console.log('File has been created successfully.');
});

// Appending
fs.appendFile('sample.txt', '\nThis line is appended to the existing file.', (err) => {
    if(err) throw err;
    console.log('Content has been appended successfully.');
});

// Reading
fs.readFile('sample.txt', 'utf8', (err, data) => {
    if(err) throw err;
    console.log('File Content:\n', data);
});