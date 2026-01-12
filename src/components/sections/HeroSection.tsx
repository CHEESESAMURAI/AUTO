'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Button } from '../ui/Button';
import { OrderModal } from '../ui/OrderModal';

export function HeroSection() {
    const [modalOpen, setModalOpen] = useState(false);
    const [modalType, setModalType] = useState<'order' | 'credit'>('order');

    const handleOpen = (type: 'order' | 'credit') => {
        setModalType(type);
        setModalOpen(true);
    };

    return (
        <section className="hero-section">
            {/* Background Placeholder - ideally video */}
            <div className="hero-video-bg"></div>

            <div className="container hero-content animate-fade-in">
                <h1 className="hero-title">
                    Автомобили из США, Германии и Кореи под ключ
                </h1>
                <p className="hero-subtitle">
                    Профессиональный подбор, выкуп и доставка автомобилей премиум-класса в Россию.
                    Полная прозрачность сделки и фиксированная стоимость.
                </p>

                <div className="hero-actions">
                    <Link href="/catalog">
                        <Button size="lg" variant="primary">Подобрать авто</Button>
                    </Link>
                    <Button size="lg" variant="outline" onClick={() => handleOpen('credit')}>Рассчитать стоимость</Button>
                </div>
            </div>

            <OrderModal
                isOpen={modalOpen}
                onClose={() => setModalOpen(false)}
                carTitle="Автомобиль под заказ"
                type={modalType}
            />
        </section>
    );
}
