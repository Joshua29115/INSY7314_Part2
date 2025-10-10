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
//Code Attribution 
//OpenAI. 2025. Chat-GPT (Version 5.0). [Large language model]. Available at:https://chatgpt.com/share/68e8d01e-9a54-800a-9b6f-6c85a1ac3783[Accessed: 10 October 2025].
