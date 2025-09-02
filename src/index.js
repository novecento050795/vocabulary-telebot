const TelegramBot = require("node-telegram-bot-api");
require("dotenv").config();

// Получаем токен из переменных окружения
const token = process.env.BOT_TOKEN;

if (!token) {
  console.error("❌ Ошибка: BOT_TOKEN не найден в .env файле");
  process.exit(1);
}

// Создаем экземпляр бота
const bot = new TelegramBot(token, { polling: true });

console.log("🤖 Бот запущен...");

// Обработчик команды /start
bot.onText(/\/start/, (msg) => {
  const chatId = msg.chat.id;
  const userName = msg.from.first_name || "друг";

  bot.sendMessage(
    chatId,
    `👋 Привет, ${userName}! Я простой бот для изучения словарного запаса. Пока что я умею только говорить "Hello World"!`
  );
});

// Обработчик команды /hello
bot.onText(/\/hello/, (msg) => {
  const chatId = msg.chat.id;
  bot.sendMessage(chatId, "🌍 Hello World!");
});

// Обработчик команды /help
bot.onText(/\/help/, (msg) => {
  const chatId = msg.chat.id;
  const helpText = `
📚 Доступные команды:
/start - Начать работу с ботом
/hello - Получить приветствие Hello World
/help - Показать это сообщение

Пока что это базовая версия бота. Скоро будет больше функций! 🚀
    `;
  bot.sendMessage(chatId, helpText);
});

// Обработчик любых других сообщений
bot.on("message", (msg) => {
  const chatId = msg.chat.id;
  const messageText = msg.text;

  // Игнорируем команды (они обрабатываются выше)
  if (messageText && !messageText.startsWith("/")) {
    bot.sendMessage(
      chatId,
      "👋 Hello World! Используйте /help для просмотра доступных команд."
    );
  }
});

// Обработка ошибок
bot.on("error", (error) => {
  console.error("❌ Ошибка бота:", error);
});

// Обработка polling ошибок
bot.on("polling_error", (error) => {
  console.error("❌ Polling ошибка:", error);
});
