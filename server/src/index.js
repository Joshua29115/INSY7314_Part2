const fs = require('fs');
const https = require('https');
const path = require('path');
const dotenv = require('dotenv');
dotenv.config();

const app = require('./app');
const { PORT = 8443 } = process.env;

const keyPath = path.join(__dirname, '..', 'certs', 'localhost-key.pem');
const certPath = path.join(__dirname, '..', 'certs', 'localhost.pem');

if (!fs.existsSync(keyPath) || !fs.existsSync(certPath)) {
  console.error('TLS certs missing. Run the mkcert step.');
  process.exit(1);
}

https.createServer(
  { key: fs.readFileSync(keyPath), cert: fs.readFileSync(certPath) },
  app
).listen(PORT, () => console.log(`HTTPS API on https://localhost:${PORT}`));
