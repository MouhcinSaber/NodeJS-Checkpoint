var http = require('http');
var fs = require('fs');
var url = require('url');

// Server Creation
const server1 = http.createServer(function (req, res) {
                res.writeHead(200, { 'Content-Type': 'text/html' });
                res.end("<h1>Hello World!</h1>\n");
        });
        server1.listen(3000, () => {
            console.log('Server running at http://localhost:3000/');
        });

