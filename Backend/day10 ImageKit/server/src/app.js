import express from 'express';
import dotenv from 'dotenv';
dotenv.config();

import postRoutes from './routes/post.route.js';

const app = express();

app.use(express.json());

app.get('/', (req, res) => {
    res.send('Welcome to the Image Upload API');
});

app.get('/health', (req, res) => {
    res.status(200).json({ status: 'UP' });
});

app.use('/api', postRoutes);


export default app;