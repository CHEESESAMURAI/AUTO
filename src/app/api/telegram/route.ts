import { NextResponse } from 'next/server';

const BOT_TOKEN = '8275917451:AAGAKAQyyDMBEEKQGq-2YyQexQ0aPrltiAU';
const CHAT_ID = '1659228199';

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { name, phone, type, carTitle, country, budget } = body;

        let title = '📬 Новая заявка с сайта';
        if (type === 'order') title = '🚗 Заказ автомобиля';
        if (type === 'credit') title = '💰 Заявка на кредит';
        if (type === 'lead') title = '📋 Подбор авто (Лендинг)';

        let message = `<b>${title}</b>\n\n`;
        message += `👤 <b>Имя:</b> ${name}\n`;
        message += `📱 <b>Телефон:</b> ${phone}\n`;

        if (carTitle) message += `🚙 <b>Авто:</b> ${carTitle}\n`;
        if (country) message += `🌍 <b>Страна:</b> ${country}\n`;
        if (budget) message += `💵 <b>Бюджет:</b> ${budget}\n`;

        message += `\n🕐 <i>${new Date().toLocaleString('ru-RU')}</i>`;

        const url = `https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`;

        const response = await fetch(url, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                chat_id: CHAT_ID,
                text: message,
                parse_mode: 'HTML',
            }),
        });

        if (!response.ok) {
            throw new Error('Telegram API error');
        }

        return NextResponse.json({ success: true });
    } catch (error) {
        console.error('Telegram notification error:', error);
        return NextResponse.json({ success: false, error: 'Failed to send notification' }, { status: 500 });
    }
}
