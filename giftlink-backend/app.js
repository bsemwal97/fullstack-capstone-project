require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');
const fs = require('fs');
const pinoHttp = require('pino-http');
const logger = require('./logger');
const connectToDatabase = require('./models/db');
const { loadData } = require('./util/import-mongo/index');

const app = express();
const port = process.env.PORT || 3060;
app.disable('x-powered-by');
app.use(cors());
app.use(express.json({ limit: '100kb' }));
app.use(pinoHttp({ logger, redact: ['req.headers.authorization'] }));

const giftRoutes = require('./routes/giftRoutes');
const searchRoutes = require('./routes/searchRoutes');
const authRoutes = require('./routes/authRoutes');

app.get('/health', (_req, res) => res.json({ status: 'ok' }));
app.use('/api/gifts', giftRoutes);
app.use('/api/search', searchRoutes);
app.use('/api/auth', authRoutes);
app.use('/api', (_req, res) => res.status(404).json({ error: 'API route not found' }));

const frontend = path.join(__dirname, 'public');
if (fs.existsSync(path.join(frontend, 'index.html'))) {
    app.use(express.static(frontend));
    app.get('*', (_req, res) => res.sendFile(path.join(frontend, 'index.html')));
} else {
    app.get('/', (_req, res) => res.send('GiftLink API'));
}

app.use((err, _req, res, _next) => {
    logger.error({ err }, 'Request failed');
    res.status(err.status || 500).json({ error: err.status === 400 ? 'Invalid request' : 'Internal Server Error' });
});

async function start() {
    await connectToDatabase();
    logger.info('Connected to DB');
    if (process.env.SEED_GIFTS === 'true') await loadData();
    app.listen(port, () => logger.info('Server running on port ' + port));
}
if (require.main === module) start().catch(err => {
    logger.error({ err }, 'Startup failed');
    process.exitCode = 1;
});
module.exports = app;
