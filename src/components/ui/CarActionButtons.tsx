'use client';

import { useState } from 'react';
import { Button } from './Button';
import { OrderModal } from './OrderModal';

interface CarActionButtonsProps {
    carTitle: string;
}

export function CarActionButtons({ carTitle }: CarActionButtonsProps) {
    const [modalOpen, setModalOpen] = useState(false);
    const [modalType, setModalType] = useState<'order' | 'credit'>('order');

    const handleOpen = (type: 'order' | 'credit') => {
        setModalType(type);
        setModalOpen(true);
    };

    return (
        <>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <Button size="lg" onClick={() => handleOpen('order')}>
                    Заказать этот авто
                </Button>
                <Button variant="outline" size="lg" onClick={() => handleOpen('credit')}>
                    Рассчитать в кредит
                </Button>
            </div>

            <OrderModal
                isOpen={modalOpen}
                onClose={() => setModalOpen(false)}
                carTitle={carTitle}
                type={modalType}
            />
        </>
    );
}
