const mineflayer = require('mineflayer');

function createBot() {
    const bot = mineflayer.createBot({
        host: 'A4LL.aternos.me', // <-- NÃO ESQUEÇA DE MUDAR ISSO
        port: 24158,
        username: 'Bot_24Horas',
        version: '1.26.3.1'
    });

    bot.on('spawn', () => {
        console.log("Bot entrou no servidor!");
        setInterval(() => {
            bot.setControlState('jump', true);
            setTimeout(() => bot.setControlState('jump', false), 500);
        }, 40000);
    });

    bot.on('end', () => {
        console.log("Desconectado. Tentando reconectar...");
        setTimeout(createBot, 10000);
    });

    bot.on('error', (err) => console.log("Erro: ", err));
}
createBot();
