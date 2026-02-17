const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const cookieParser = require('cookie-parser');

const errorMiddleware = require('./middlewares/error.middlewares');

const app = express();

app.use(helmet());
app.use(cors({ origin: "*", credentials: true }));
app.use(express.json());
app.use(cookieParser());
app.use(morgan('dev'));

const routes = require("./routes")
app.use("/api/v1", routes)

app.get('/health', (req, res) => {
    res.json({success : true, message: 'API is running' });
});

app.use(errorMiddleware); 

module.exports = app;