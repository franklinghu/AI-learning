import localtunnel from 'localtunnel';

async function start() {
  try {
    const tunnel = await localtunnel({ port: 4173 });

    console.log('========================================');
    console.log('  智学未来 - 在线教育平台');
    console.log('========================================');
    console.log('');
    console.log('本地服务:');
    console.log('  http://localhost:5173  (开发模式 - 热重载)');
    console.log('  http://localhost:4173  (生产预览)');
    console.log('');
    console.log('公网访问地址:');
    console.log('  ' + tunnel.url);
    console.log('');
    console.log('说明:');
    console.log('  - 首次访问需点击 "Click to Continue" 确认页面');
    console.log('  - 这是 localtunnel.me 的安全提示，正常流程');
    console.log('  - 也可在请求头中添加 bypass-tunnel-reminder: 1 跳过');
    console.log('');
    console.log('服务已就绪，可以访问测试了！');
    console.log('========================================');
    console.log('');

    tunnel.on('close', () => {
      console.log('Tunnel closed');
    });

    tunnel.on('error', (err) => {
      console.error('Tunnel error:', err);
    });

    setInterval(() => {}, 1000);
  } catch (error) {
    console.error('Failed to create tunnel:', error.message);
    process.exit(1);
  }
}

start();
