import localtunnel from 'localtunnel';
import fs from 'fs';

console.log('Starting tunnel for port 4173...');

const tunnel = await localtunnel({ port: 4173 });

console.log('Tunnel URL:', tunnel.url);

fs.writeFileSync('/workspace/education-platform/url.txt', tunnel.url);

console.log('URL saved to url.txt');
console.log('Keeping tunnel alive...');

tunnel.on('close', () => {
  console.log('Tunnel closed');
});

tunnel.on('error', (err) => {
  console.error('Error:', err.message);
});

setInterval(() => {}, 1000);
