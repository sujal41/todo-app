const rateLimit = require('express-rate-limit');


const authLimiter = rateLimit({
    windowMs: (parseInt(process.env.RATE_LIMIT_WINDOW_MINUTES) || 15) * 60 * 1000,
    max: parseInt(process.env.RATE_LIMIT_MAX) || 10,
message: { message: 'Too many requests from this IP, please try again later.' },
});


module.exports = { authLimiter };