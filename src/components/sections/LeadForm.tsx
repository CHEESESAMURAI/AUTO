'use client';

import { useState } from 'react';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';

export function LeadForm() {
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);

        const formData = new FormData(e.target as HTMLFormElement);
        const name = formData.get('name');
        const phone = formData.get('phone');
        const country = formData.get('country');

        try {
            await fetch('/api/telegram', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    type: 'lead',
                    name,
                    phone,
                    country,
                }),
            });

            alert('Спасибо! Мы свяжемся с вами в течение 15 минут.');
            (e.target as HTMLFormElement).reset();
        } catch (error) {
            alert('Ошибка отправки. Попробуйте позже.');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <section className="container">
            <div className="lead-form-section">
                <div style={{ maxWidth: '600px', margin: '0 auto', padding: '0 24px', textAlign: 'center' }}>
                    <h2 style={{ fontSize: '36px', marginBottom: '16px' }}>Подберем автомобиль вашей мечты</h2>
                    <p style={{ color: '#ccc', marginBottom: '48px', fontSize: '18px' }}>
                        Оставьте заявку, и мы бесплатно рассчитаем стоимость авто с доставкой в ваш город под ключ.
                    </p>

                    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '24px', background: 'rgba(20,20,20,0.9)', padding: '48px', borderRadius: '16px', backdropFilter: 'blur(10px)', border: '1px solid rgba(255,255,255,0.1)' }}>
                        <Input name="name" placeholder="Ваше имя" required />
                        <Input name="phone" placeholder="Телефон" type="tel" required />

                        <div style={{ textAlign: 'left' }}>
                            <label className="input-label" style={{ marginBottom: '8px', display: 'block' }}>Интересующая страна</label>
                            <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
                                {['США', 'Германия', 'Корея', 'Китай'].map(country => (
                                    <label key={country} style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', fontSize: '14px', color: '#ccc' }}>
                                        <input type="radio" name="country" value={country} style={{ accentColor: 'var(--accent-gold)' }} />
                                        {country}
                                    </label>
                                ))}
                            </div>
                        </div>

                        <Button type="submit" size="lg" isLoading={isLoading} className="w-full">
                            Подобрать автомобиль
                        </Button>

                        <p style={{ fontSize: '12px', color: '#666', marginTop: '16px' }}>
                            Нажимая кнопку, вы соглашаетесь с политикой обработки персональных данных.
                        </p>
                    </form>
                </div>
            </div>
        </section>
    );
}
