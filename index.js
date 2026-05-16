// Import HTTP module
const http = require('http');

// Import database connection
const db = require('./db');

// Server port
const PORT = 5000;


// Create server
const server = http.createServer((req, res) => {

    // HOME ROUTE
    if (req.url === '/' && req.method === 'GET') {

        res.writeHead(200, {
            'Content-Type': 'text/plain'
        });

        res.end('GPS Live Tracking Server Running');
    }


    // HEALTH ROUTE
    else if (req.url === '/health' && req.method === 'GET') {

        res.writeHead(200, {
            'Content-Type': 'text/plain'
        });

        res.end('Server is healthy');
    }


    // GPS API
    else if (req.url === '/gps' && req.method === 'POST') {

        let body = '';

        // Receive request data
        req.on('data', chunk => {
            body += chunk.toString();
        });


        // After receiving complete body
        req.on('end', () => {

            // Convert JSON string to object
            const gpsData = JSON.parse(body);

            console.log(gpsData);

            // SQL Query
            const query = `
                INSERT INTO gps_logs
                (vehicle_id, latitude, longitude, speed)
                VALUES (?, ?, ?, ?)
            `;

            // Insert into database
            db.query(
                query,
                [
                    gpsData.vehicleId,
                    gpsData.latitude,
                    gpsData.longitude,
                    gpsData.speed
                ],
                (err, result) => {

                    if (err) {

                        console.log(err);

                        res.writeHead(500, {
                            'Content-Type': 'application/json'
                        });

                        res.end(JSON.stringify({
                            message: 'Database insert failed'
                        }));

                    } else {

                        res.writeHead(200, {
                            'Content-Type': 'application/json'
                        });

                        res.end(JSON.stringify({
                            message: 'GPS data stored successfully',
                            insertedId: result.insertId
                        }));

                    }

                }
            );

        });

    }


    // UNKNOWN ROUTE
    else {

        res.writeHead(404, {
            'Content-Type': 'text/plain'
        });

        res.end('404 Not Found');
    }

});


// Start server
server.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});