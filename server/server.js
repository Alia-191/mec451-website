// Local server: `npm start` → http://localhost:3000
import app from './app.js';

const PORT = Number(process.env.PORT) || 3000;
app.listen(PORT, () => {
  console.log(`\n  MEC451 Technical Systems is running`);
  console.log(`  ➜  http://localhost:${PORT}\n`);
});
