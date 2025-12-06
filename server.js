
import express from 'express';
import cors from 'cors';

const app = express();
const PORT = 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Sample API endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Express server is running' });
});

// Sample flight data endpoint
app.get('/api/flights', (req, res) => {
  res.json({ 
    message: 'Flight data endpoint',
    flights: []
  });
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Express server running on http://0.0.0.0:${PORT}`);
});
