const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();

// Exercise 1
app.get('/api/exercise1', (req, res) => {
    res.sendFile(path.join(__dirname, 'lib', 'index.html'));
});

// Exercise 2
app.get('/api/exercise2', (req, res) => {
    const data = fs.readFileSync('./lib/users.txt', 'utf-8');
    const rows = data.split('\n');

    let table = `<table border="1">
    <tr><th>Name</th><th>Age</th><th>Gender</th><th>City</th></tr>`;

    rows.forEach(line => {
        const cols = line.split('|');
        if (cols.length === 4) {
            table += `<tr>
            <td>${cols[0].trim()}</td>
            <td>${cols[1].trim()}</td>
            <td>${cols[2].trim()}</td>
            <td>${cols[3].trim()}</td></tr>`;
        }
    });

    table += `</table>`;
    res.send(table);
});

// Exercise 3
app.get('/api/exercise3/pages/:page', (req, res) => {
    const page = req.params.page;
    res.sendFile(path.join(__dirname, 'lib', `${page}.html`));
});

// Exercise 4
app.use(express.static('public'));

// IMPORTANT
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on ${PORT}`);
});