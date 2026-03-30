const http = require('http');
const fs = require('fs');
const path = require('path');

const server = http.createServer((req, res) => {
    if (req.url === '/api/exercise2') {
        const filePath = path.join(__dirname, 'lib', 'users.txt');

        fs.readFile(filePath, 'utf-8', (err, data) => {
            if (err) {
                res.writeHead(500);
                res.end('Error reading file');
                return;
            }

            const rows = data.split('\n');
            let table = `<table border="1">
                <tr>
                    <th>Name</th>
                    <th>Age</th>
                    <th>Gender</th>
                    <th>City</th>
                </tr>`;

            rows.forEach(line => {
                const cols = line.split('|');
                if (cols.length === 4) {
                    table += `<tr>
                        <td>${cols[0].trim()}</td>
                        <td>${cols[1].trim()}</td>
                        <td>${cols[2].trim()}</td>
                        <td>${cols[3].trim()}</td>
                    </tr>`;
                }
            });

            table += `</table>`;

            res.writeHead(200, { 'Content-Type': 'text/html' });
            res.end(table);
        });
    }
});

server.listen(3000, () => {
    console.log('Exercise2 running on port 3000');
});