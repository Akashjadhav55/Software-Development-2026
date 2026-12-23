const express = require('express');
const cors = require('cors');
const { notFound, errorHandler } = require('./middleware/error');

const app = express();

app.use(cors());
app.use(express.json());

app.get('/api/health', (_req, res) => {
    res.json({ success: true, status: 'ok' });
});

// Feature routes will be added right here

// MUST be at the very bottom
app.use(notFound);
app.use(errorHandler);

module.exports = app;