import Link from 'next/link';
import { notFound } from 'next/navigation';
import { mockCars } from '@/lib/mock-data';
import { Button } from '@/components/ui/Button';
import { CarActionButtons } from '@/components/ui/CarActionButtons';
import { CarPurchaseInfo } from '@/components/sections/CarPurchaseInfo';
import { CarGallery } from '@/components/ui/CarGallery';
import { ChevronLeft, Calendar, Gauge, Fuel, CheckCircle } from 'lucide-react';

export default async function CarDetailsPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const car = mockCars.find(c => c.id === id);

    if (!car) {
        notFound();
    }

    return (
        <div className="container py-8" style={{ padding: '48px 24px' }}>
            <Link href="/catalog" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', marginBottom: '32px', color: 'var(--text-secondary)' }}>
                <ChevronLeft size={16} /> Назад в каталог
            </Link>

            <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: '48px' }} className="car-details-grid">
                {/* Left Column: Images */}
                <CarGallery
                    images={car.gallery && car.gallery.length > 0 ? car.gallery : [car.image]}
                    title={car.title}
                />

                {/* Right Column: Info */}
                <div>
                    <h1 style={{ fontSize: '32px', fontWeight: 'bold', marginBottom: '16px' }}>{car.title}</h1>
                    <div style={{ fontSize: '40px', fontWeight: '800', color: 'var(--accent-gold)', marginBottom: '32px' }}>
                        {new Intl.NumberFormat('ru-RU', { style: 'currency', currency: 'RUB', maximumFractionDigits: 0 }).format(car.price)}
                    </div>

                    <div style={{ background: 'var(--bg-secondary)', padding: '24px', borderRadius: '16px', marginBottom: '32px' }}>
                        <h3 style={{ marginBottom: '16px', fontSize: '18px' }}>Характеристики</h3>
                        <div style={{ display: 'grid', gap: '16px' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '8px' }}>
                                <span style={{ color: 'var(--text-secondary)' }}>Год выпуска</span>
                                <span>{car.year}</span>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '8px' }}>
                                <span style={{ color: 'var(--text-secondary)' }}>Пробег</span>
                                <span>{car.mileage.toLocaleString('ru-RU')} км</span>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '8px' }}>
                                <span style={{ color: 'var(--text-secondary)' }}>Двигатель</span>
                                <span>{car.fuel}</span>
                            </div>
                            {car.bodyType && (
                                <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '8px' }}>
                                    <span style={{ color: 'var(--text-secondary)' }}>Кузов</span>
                                    <span>{car.bodyType}</span>
                                </div>
                            )}
                            {car.drive && (
                                <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '8px' }}>
                                    <span style={{ color: 'var(--text-secondary)' }}>Привод</span>
                                    <span>{car.drive}</span>
                                </div>
                            )}
                            {car.color && (
                                <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '8px' }}>
                                    <span style={{ color: 'var(--text-secondary)' }}>Цвет</span>
                                    <span>{car.color}</span>
                                </div>
                            )}
                            {car.cylinders && (
                                <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '8px' }}>
                                    <span style={{ color: 'var(--text-secondary)' }}>Цилиндры</span>
                                    <span>{car.cylinders}</span>
                                </div>
                            )}
                        </div>
                    </div>

                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '24px', justifyContent: 'space-between', alignItems: 'flex-end', marginTop: 'auto' }}>
                        <div style={{ flex: '1 1 200px' }}>
                            <h3 style={{ marginBottom: '12px', fontSize: '16px', fontWeight: 'bold' }}>В стоимость включено:</h3>
                            <ul style={{ display: 'grid', gap: '8px', color: 'var(--text-secondary)', fontSize: '13px' }}>
                                {['Покупка авто', 'Доставка до РФ', 'Таможенное оформление', 'Утильсбор и СБКТС', 'Комиссия компании'].map((item, i) => (
                                    <li key={i} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}> <CheckCircle size={14} color="var(--accent-gold)" /> {item} </li>
                                ))}
                            </ul>
                        </div>

                        <div style={{ flex: '1 1 auto', minWidth: '200px' }}>
                            <CarActionButtons carTitle={car.title} />
                        </div>
                    </div>
                </div>
            </div>

            <CarPurchaseInfo car={car} />
        </div>
    );
}
