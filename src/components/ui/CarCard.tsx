'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Button } from './Button';
import { Fuel, Gauge, Calendar, ChevronLeft, ChevronRight } from 'lucide-react';

export interface Car {
    id: string;
    title: string;
    price: number;
    image: string;
    year: number;
    mileage: number;
    fuel: string;
    // Extended properties
    gallery?: string[];
    bodyType?: string;
    drive?: string;
    color?: string;
    cylinders?: number;
    engineVolume?: string;
    country: string;
}

export const CarCard = ({ car }: { car: Car }) => {
    const [currentImageIndex, setCurrentImageIndex] = useState(0);
    const images = car.gallery && car.gallery.length > 0 ? car.gallery : [car.image];
    const hasMultipleImages = images.length > 1;

    const nextImage = (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setCurrentImageIndex((prev) => (prev + 1) % images.length);
    };

    const prevImage = (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setCurrentImageIndex((prev) => (prev - 1 + images.length) % images.length);
    };

    return (
        <div className="car-card">
            <div className="car-image-container group">
                {/* Clickable Area navigating to Details */}
                <Link href={`/catalog/${car.id}`} className="block w-full h-full absolute inset-0 z-0">
                    <div
                        className="car-image transition-all duration-300"
                        style={{ backgroundImage: `url(${images[currentImageIndex]})` }}
                    />
                </Link>

                {/* Slider Controls - Higher Z-Index to sit above the Link */}
                {hasMultipleImages && (
                    <>
                        <button
                            onClick={prevImage}
                            className="slider-btn slider-btn-prev"
                        >
                            <ChevronLeft size={20} />
                        </button>
                        <button
                            onClick={nextImage}
                            className="slider-btn slider-btn-next"
                        >
                            <ChevronRight size={20} />
                        </button>
                        <div className="slider-dots">
                            {images.map((_, idx) => (
                                <div
                                    key={idx}
                                    className={`slider-dot ${idx === currentImageIndex ? 'active' : ''}`}
                                />
                            ))}
                        </div>
                    </>
                )}

                <div className="car-price-badge">
                    {new Intl.NumberFormat('ru-RU', { style: 'currency', currency: 'RUB', maximumFractionDigits: 0 }).format(car.price)}
                </div>
            </div>

            <div className="car-content">
                <h3 className="car-title">{car.title}</h3>

                <div className="car-specs">
                    <div className="spec-item">
                        <Calendar size={16} />
                        <span>{car.year}</span>
                    </div>
                    <div className="spec-item">
                        <Gauge size={16} />
                        <span>{car.mileage.toLocaleString('ru-RU')} км</span>
                    </div>
                    <div className="spec-item">
                        <Fuel size={16} />
                        <span>{car.fuel}</span>
                    </div>
                </div>

                <Link href={`/catalog/${car.id}`} style={{ width: '100%' }}>
                    <Button variant="outline" style={{ width: '100%' }}>Подробнее</Button>
                </Link>
            </div>
        </div>
    );
};
