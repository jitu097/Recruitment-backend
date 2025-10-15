// Root server entry to make deployment tools that run from project root work
// It imports dotenv and starts the app exported from ./src/app.js
import dotenv from 'dotenv';
import app from './src/app.js';

dotenv.config();

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
