const express = require('express');
const path = require('path');

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const PUBLIC_DIR = path.resolve(__dirname);

app.use((req, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate');
  next();
});

// Launch directly into vms.html on root while keeping /index.html accessible
app.get('/', (req, res) => {
  res.sendFile(path.join(PUBLIC_DIR, 'index.html'));
});

// Serve static portfolio files and assets
app.use(
  express.static(PUBLIC_DIR, {
    dotfiles: 'deny',
    index: 'index.html',
    extensions: ['html'],
  })
);

app.use((req, res) => {
  res.status(404).type('text/plain').send(`404 Not Found: ${req.path}`);
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`=======================================================`);
  console.log(`PORTFOLIO SERVER ACTIVE on http://0.0.0.0:${PORT}/`);
  console.log(`  VMS Case Study:       http://localhost:${PORT}/vms`);
  console.log(`  Portfolio Home:       http://localhost:${PORT}/`);
  console.log(`  AERA Case Study:      http://localhost:${PORT}/aera.html`);
  console.log(`  GLIDE Case Study:     http://localhost:${PORT}/glide.html`);
  console.log(`  Nordic ONE Case Study: http://localhost:${PORT}/nordic.html`);
  console.log(`  Nordic OS Case Study:  http://localhost:${PORT}/nordicos.html`);
  console.log(`  Design System:        http://localhost:${PORT}/design-system/index.html`);
  console.log(`=======================================================`);
});
