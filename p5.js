// Create a Node.js application demonstrating asynchronous operations using callbacks/ promises.

const students = [
  { id: 1, name: 'Alice' },
  { id: 2, name: 'Bob' },
  { id: 3, name: 'Charlie' }
];

// Function using callback
function getStudentById(id, callback){
    setTimeout(() => {
        const student = students.find(s => s.id === id);
        if(student){
            callback(null, student);
        } else {
            callback(new Error('Student not found'), null);
        }
    }, 1000);
}
    
// Call the function
getStudentById(2, (err, student) => {
    if(err){
        console.error(err.message);
    } else {
        console.log(student);
    }
});


// Function using Promise
function getStudentByID(id) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const student = students.find(s => s.id === id);
            if(student){
                resolve(student);
            } else {
                reject(new Error('Student not found'));
            }
        }, 2000);
    });
}

// Call the function
getStudentByID(3)
    .then(student => console.log(student))
    .catch(err => console.error(err.message));