import express from 'express';
import path from 'path';
import { createPrintfulOrder } from './printful.js';

const app = express();

// Your existing backend routes (e.g., /upscale, /order)
// (Make sure to keep these above the static file serving routes)

// Serve static files from React app
app.use(express.static(path.join(path.resolve(), '../frontend/build')));

app.get('*', (req, res) => {
  res.sendFile(path.join(path.resolve(), '../frontend/build', 'index.html'));
});

// (Your app.listen code should remain at the bottom, unchanged)
