// 1. Import Express
const express = require('express');
// 2. Initialize application
const app = express();
const PORT = 3000;
// 3. Define a root GET route
app.get('/', (req, res) => {
 res.send('Welcome to CSC 1051 Express Server!');
});
// 4. Start listening on PORT 3000
app.listen(PORT, () => {
 console.log(`Server is running at http://localhost:${PORT}`);
});