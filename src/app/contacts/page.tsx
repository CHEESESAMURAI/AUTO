'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Input, TextArea } from '@/components/ui/Input';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';

export default function ContactsPage() {
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);

        const formData = new FormData(e.target as HTMLFormElement);
        const name = formData.get('name');
        const phone = formData.get('phone');
        const message = formData.get('message');

        try {
            await fetch('/api/telegram', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    type: 'contact',
                    name,
                    phone,
                    budget: message // Using budget field for message to keep API simple, or I could update API
                }),
            });

            alert('Сообщение отправлено! Мы ответим вам в ближайшее время.');
            (e.target as HTMLFormElement).reset();
        } catch (error) {
            alert('Ошибка отправки. Пожалуйста, напишите нам в мессенджеры.');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="container content-page">
            <h1 className="page-title">Контакты</h1>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '64px' }}>
                <div>
                    <div className="info-card contact-card">
                        <div className="contact-row">
                            <Phone color="var(--accent-gold)" />
                            <div>
                                <div className="text-muted text-sm">Телефон</div>
                                <div>+7 (999) 000-00-00</div>
                            </div>
                        </div>
                        <div className="contact-row">
                            <Mail color="var(--accent-gold)" />
                            <div>
                                <div className="text-muted text-sm">Email</div>
                                <div>info@autoimport.ru</div>
                            </div>
                        </div>
                        <div className="contact-row">
                            <MapPin color="var(--accent-gold)" />
                            <div>
                                <div className="text-muted text-sm">Офис</div>
                                <div>г. Москва, Пресненская наб., 12</div>
                            </div>
                        </div>
                        <div className="contact-row">
                            <Clock color="var(--accent-gold)" />
                            <div>
                                <div className="text-muted text-sm">Режим работы</div>
                                <div>Пн-Пт: 10:00 - 19:00</div>
                            </div>
                        </div>
                    </div>
                </div>

                <div>
                    <h2 style={{ fontSize: '24px', marginBottom: '24px' }}>Напишите нам</h2>
                    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                        <Input name="name" placeholder="Ваше имя" required />
                        <Input name="phone" placeholder="Телефон" required />
                        <TextArea name="message" placeholder="Ваше сообщение" required />
                        <Button size="lg" isLoading={isLoading}>Отправить</Button>
                    </form>
                </div>
            </div>
        </div>
    );
}
