// Import mysql2 package
const mysql = require('mysql2');


// Create MySQL connection
const connection = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'root',
    database: 'gps_telematics'
});


// Connect to database
connection.connect((err) => {

    if (err) {
        console.log('Database connection failed');
        console.log(err);
    } else {
        console.log('Database connected successfully');
    }

});


// Export connection
module.exports = connection;