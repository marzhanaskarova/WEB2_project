import express from 'express';
import { fileURLToPath } from 'node:url';
import logger from './middleware/logger.js';
import bookRoutes from './routes/books.routes.js';
import { notFound, errorHandler } from './middleware/errors.js';

const app = express();

app.use(logger); // first, so rejected requests are logged too
app.use(express.json());
app.use(express.static(fileURLToPath(new URL('../../client', import.meta.url))));
app.use('/api/books', bookRoutes);
app.use(notFound);
app.use(errorHandler);

export default app;
