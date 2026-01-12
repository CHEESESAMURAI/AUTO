#!/bin/bash

# Скрипт автоматического развертывания
# Запускать от имени root (или через sudo)

echo "--- Начинаем установку системных компонентов ---"
apt update
apt install -y curl git nginx certbot python3-certbot-nginx

# Установка Node.js 20
echo "--- Устанавливаем Node.js ---"
curl -fsSL https://deb.nodesource.com/setup_20.x | bash -
apt install -y nodejs

# Установка PM2
echo "--- Устанавливаем PM2 ---"
npm install -g pm2

echo "--- Устанавливаем зависимости проекта и собираем ---"
# Мы находимся в папке проекта
npm install
npm run build

echo "--- Запускаем приложение через PM2 ---"
pm2 delete "car-import-site" 2>/dev/null || true
pm2 start npm --name "car-import-site" -- start
pm2 save
pm2 startup | bash

echo "--- Настраиваем Nginx ---"
# Копируем конфиг, который лежит в папке nginx/ проекта
cp nginx/autoimportrussia.ru /etc/nginx/sites-available/
ln -sf /etc/nginx/sites-available/autoimportrussia.ru /etc/nginx/sites-enabled/

# Удаляем дефолтный конфиг, если есть
rm -f /etc/nginx/sites-enabled/default

# Проверяем и перезапускаем
nginx -t
systemctl restart nginx

echo "--- Настраиваем SSL сертификат ---"
# Пытаемся получить сертификат автоматически
certbot --nginx -d autoimportrussia.ru -d www.autoimportrussia.ru --non-interactive --agree-tos -m admin@autoimportrussia.ru --redirect

echo "===== ГОТОВО! Сайт должен работать по адресу https://autoimportrussia.ru ====="
