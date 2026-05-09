require("dotenv").config();
const app = require('./app');

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT} or Open api docs at http://localhost:${PORT}/api-docs`);
});

const pool = require('./config/db');
pool.getConnection()
    .then(connection => {
        console.log('Database connected successfully');
        connection.release();
    })
    .catch(err => {
        console.error('Database connection failed:', err);
    });