'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Button } from '../ui/Button';
import { Menu, X } from 'lucide-react';
import { OrderModal } from '../ui/OrderModal';

export function Header() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isOrderModalOpen, setIsOrderModalOpen] = useState(false);

    return (
        <>
            <header className="site-header">
                <div className="container header-inner">
                    <Link href="/" className="logo">
                        Auto<span>Import</span>
                    </Link>

                    <nav className={`nav-desktop ${isMenuOpen ? 'mobile-open' : ''}`}>
                        {/* Mobile header inside nav for close button */}
                        <div className="mobile-nav-header">
                            <span className="logo">Auto<span>Import</span></span>
                            <button className="mobile-menu-btn" onClick={() => setIsMenuOpen(false)}>
                                <X size={24} />
                            </button>
                        </div>
                        <Link href="/catalog" className="nav-link" onClick={() => setIsMenuOpen(false)}>Каталог</Link>
                        <Link href="/#calculate" className="nav-link" onClick={() => setIsMenuOpen(false)}>Калькулятор</Link>
                        <Link href="/process" className="nav-link" onClick={() => setIsMenuOpen(false)}>Импорт</Link>
                        <Link href="/about" className="nav-link" onClick={() => setIsMenuOpen(false)}>О нас</Link>
                        <Link href="/contacts" className="nav-link" onClick={() => setIsMenuOpen(false)}>Контакты</Link>

                        <div className="mobile-only-actions">
                            <Button
                                variant="outline"
                                style={{ width: '100%' }}
                                onClick={() => {
                                    setIsMenuOpen(false);
                                    setIsOrderModalOpen(true);
                                }}
                            >
                                Заказать авто
                            </Button>
                        </div>
                    </nav>

                    <div className="header-actions">
                        <Button variant="outline" size="sm" onClick={() => setIsOrderModalOpen(true)}>
                            Заказать авто
                        </Button>
                    </div>

                    <button className="mobile-menu-btn" aria-label="Menu" onClick={() => setIsMenuOpen(true)}>
                        <Menu size={24} />
                    </button>
                </div>

                {/* Overlay */}
                {isMenuOpen && (
                    <div
                        style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', zIndex: 90 }}
                        onClick={() => setIsMenuOpen(false)}
                    />
                )}
            </header>

            <OrderModal
                isOpen={isOrderModalOpen}
                onClose={() => setIsOrderModalOpen(false)}
                carTitle="Подобранный автомобиль"
                type="order"
            />
        </>
    );
}
