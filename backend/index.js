require('dotenv').config();

const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors({
  origin: [
    'https://aychaudh121-maker.github.io'
  ]
}));

app.use(express.json({ limit: '10mb' }));

app.get('/health', (req, res) => {
  res.json({
    status: 'ok',
    app: 'REEL REIMAGINED STUDIO',
    message: 'Backend server is running'
  });
});


app.post('/api/video/generate', (req, res) => {
  const { prompt, duration } = req.body || {};

  if (typeof prompt !== 'string' || !prompt.trim()) {
    return res.status(400).json({
      status: 'error',
      message: 'Please enter a video prompt.'
    });
  }

  if (prompt.length > 2000) {
    return res.status(400).json({
      status: 'error',
      message: 'Prompt must be 2000 characters or less.'
    });
  }

  if (![5, 10, 15].includes(Number(duration))) {
    return res.status(400).json({
      status: 'error',
      message: 'Duration must be 5, 10 or 15 seconds.'
    });
  }

  return res.status(501).json({
    status: 'not_configured',
    message: 'AI video provider integration is the next development step.',
    received: {
      prompt: prompt.trim(),
      duration: Number(duration)
    }
  });
});


app.post('/api/cartoon/create', (req, res) => {
  const { story, language = 'Hindi', style = '3D Cartoon', duration = 30 } = req.body || {};

  if (typeof story !== 'string' || !story.trim()) {
    return res.status(400).json({
      status: 'error',
      message: 'Please enter a cartoon story.'
    });
  }

  if (story.length > 10000) {
    return res.status(400).json({
      status: 'error',
      message: 'Story must be 10000 characters or less.'
    });
  }

  if (![30, 60, 120, 180].includes(Number(duration))) {
    return res.status(400).json({
      status: 'error',
      message: 'Duration must be 30, 60, 120 or 180 seconds.'
    });
  }

  return res.status(501).json({
    status: 'not_configured',
    message: 'AI cartoon generation integration is the next development step.',
    received: {
      story: story.trim(),
      language,
      style,
      duration: Number(duration)
    }
  });
});

app.listen(PORT, '127.0.0.1', () => {
  console.log(`Reel Studio backend running on port ${PORT}`);
});
