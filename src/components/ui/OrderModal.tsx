'use client';

import { useState } from 'react';
import { Button } from './Button';
import { Input } from './Input';
import { Modal } from './Modal';

interface OrderModalProps {
    isOpen: boolean;
    onClose: () => void;
    carTitle: string;
    type: 'order' | 'credit';
}

export function OrderModal({ isOpen, onClose, carTitle, type }: OrderModalProps) {
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        // Basic validation
        const formData = new FormData(e.target as HTMLFormElement);
        const name = formData.get('name');
        const phone = formData.get('phone');

        try {
            await fetch('/api/telegram', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    name,
                    phone,
                    type,
                    carTitle,
                }),
            });

            setSubmitted(true);
            setTimeout(() => {
                setSubmitted(false);
                onClose();
            }, 3000);
        } catch (error) {
            alert('Ошибка отправки. Пожалуйста, позвоните нам.');
        }
    };

    const title = type === 'order' ? 'Заказ автомобиля' : 'Рассчитать кредит';
    const subtitle = type === 'order'
        ? `Оставьте заявку на ${carTitle}, и мы свяжемся с вами в течение 15 минут.`
        : `Получите расчет кредита на ${carTitle} с лучшими ставками.`;

    return (
        <Modal isOpen={isOpen} onClose={onClose} title={title}>
            {submitted ? (
                <div className="modal-success">
                    <div className="modal-success-icon">✓</div>
                    <h4 style={{ fontSize: '20px', fontWeight: 'bold', marginBottom: '8px' }}>Заявка отправлена!</h4>
                    <p style={{ color: 'var(--text-secondary)' }}>Менеджер свяжется с вами в ближайшее время.</p>
                </div>
            ) : (
                <form onSubmit={handleSubmit} className="modal-form">
                    <p className="modal-subtitle">{subtitle}</p>

                    <div>
                        <Input name="name" placeholder="Ваше имя" required style={{ background: '#222', borderColor: 'rgba(255,255,255,0.1)' }} />
                    </div>
                    <div>
                        <Input name="phone" placeholder="Телефон" type="tel" required style={{ background: '#222', borderColor: 'rgba(255,255,255,0.1)' }} />
                    </div>

                    <Button type="submit" size="lg" style={{ marginTop: '16px', width: '100%' }}>
                        {type === 'order' ? 'Отправить заявку' : 'Получить расчет'}
                    </Button>

                    <p className="modal-legal">
                        Нажимая кнопку, вы соглашаетесь с политикой обработки персональных данных
                    </p>
                </form>
            )}
        </Modal>
    );
}
