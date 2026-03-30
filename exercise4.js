const express = require('express');
const app = express();

// Serve static files automatically
app.use(express.static('public'));

app.listen(3000, () => {
    console.log('Exercise4 running on port 3000');
});