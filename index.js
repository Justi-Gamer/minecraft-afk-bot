const mineflayer = require('mineflayer');

const BOT_USERNAME = 'AFK_Bot';

function createBot() {
  console.log(`[${new Date().toISOString()}] Bot ulanmoqda...`);

  const bot = mineflayer.createBot({
    host: 'JustiSMP.aternos.me',
    port: 27637,
    username: BOT_USERNAME,
    version: false,
    hideErrors: true
  });

  bot.once('spawn', () => {
    console.log(`[${new Date().toISOString()}] Bot serverga muvaffaqiyatli ulandi!`);

    bot.inventory.items();

    setInterval(() => {
      if (bot.entity) {
        bot.look(bot.entity.yaw, bot.entity.pitch, false);
      }
    }, 4000);

    setInterval(() => {
      if (bot.entity) {
        bot.setControlState('jump', true);
        setTimeout(() => {
          bot.setControlState('jump', false);
        }, 100);
      }
    }, 60000);
  });

  bot.on('message', (jsonMsg) => {
    const msg = jsonMsg.toString();
    if (msg.includes(BOT_USERNAME)) return;
    if (msg.trim().length > 0) {
      console.log(`[Chat] ${msg}`);
    }
  });

  bot.on('error', (err) => {
    console.log(`[${new Date().toISOString()}] Xatolik: ${err.message}`);
  });

  bot.on('kicked', (reason) => {
    console.log(`[${new Date().toISOString()}] Serverdan haydaldi: ${reason}`);
    reconnect();
  });

  bot.on('end', (reason) => {
    console.log(`[${new Date().toISOString()}] Ulanish tugadi: ${reason}`);
    reconnect();
  });

  bot.on('windowOpen', (window) => {
    bot.closeWindow(window);
  });

  bot.on('death', () => {
    console.log(`[${new Date().toISOString()}] Bot o'ldi, respown kutmoqda...`);
  });
}

function reconnect() {
  const delay = 15000;
  console.log(`[${new Date().toISOString()}] ${delay / 1000} soniyadan keyin qayta ulanadi...`);
  setTimeout(createBot, delay);
}

createBot();