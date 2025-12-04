require('dotenv').config();
const express = require('express');
const morgan = require('morgan');
const helmet = require('helmet');
const cors = require('cors');
const connectDB = require('./config/db');
const authRoutes = require('./routes/auth');
const userRoutes = require('./routes/user');
const todoRoutes = require('./routes/todos');
const errorHandler = require('./middleware/errorMiddleware');


const app = express();
const PORT = process.env.PORT || 5000;


// first connect db
connectDB();


// middlewares
app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));


// routess
app.use('/api/auth', authRoutes);
app.use('/api/user', userRoutes);
app.use('/api/todos', todoRoutes);


// for handling errors
app.use(errorHandler);


app.listen(PORT, () => {
console.log(`The server running on http://localhost:${PORT}`);
});