import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import contentRoutes from './routes/contentRoutes.js';
import scheduleRoutes from './routes/scheduleRoutes.js';
import deviceRoutes from './routes/deviceRoutes.js';
import playlistRoutes from './routes/playlistRoutes.js';
import dashboardRoutes from './routes/dashboardRoutes.js';
import { errorHandler, notFound } from './middleware/errorHandler.js';

const app = express();

app.use(cors());
app.use(express.json({ limit: '2mb' }));
app.use(morgan('dev'));

app.get('/health', (_req, res) => {
  res.json({ ok: true, service: 'signage-cms-api' });
});

app.use('/api/contents', contentRoutes);
app.use('/api/schedules', scheduleRoutes);
app.use('/api/devices', deviceRoutes);
app.use('/api/playlists', playlistRoutes);
app.use('/api/dashboard', dashboardRoutes);

app.use(notFound);
app.use(errorHandler);

export default app;
