const { spawn } = require('child_process');

const lt = spawn('/root/.npm/_npx/75ac80b86e83d4a2/node_modules/.bin/lt', ['--port', '4173', '--local-host', '127.0.0.1']);

lt.stdout.on('data', (data) => {
  const output = data.toString();
  console.log('URL:', output.match(/https?:\/\/[^\s]+/)?.[0] || output.trim());
});

lt.stderr.on('data', (data) => {
  console.error('ERR:', data.toString());
});

lt.on('close', (code) => {
  console.log(`lt exited with code ${code}`);
});

setTimeout(() => {
  console.log('Still running...');
}, 30000);
