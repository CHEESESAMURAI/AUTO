'use client';

import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface CarGalleryProps {
    images: string[];
    title: string;
}

export function CarGallery({ images, title }: CarGalleryProps) {
    const [activeIndex, setActiveIndex] = useState(0);

    const nextImage = () => {
        setActiveIndex((prev) => (prev + 1) % images.length);
    };

    const prevImage = () => {
        setActiveIndex((prev) => (prev - 1 + images.length) % images.length);
    };

    return (
        <div className="gallery-container">
            {/* Main Image */}
            <div className="gallery-main group">
                <img
                    src={images[activeIndex]}
                    alt={`${title} - view ${activeIndex + 1}`}
                    className="gallery-image"
                />

                {images.length > 1 && (
                    <>
                        {/* Arrows */}
                        <button
                            onClick={prevImage}
                            className="gallery-nav-btn gallery-prev"
                        >
                            <ChevronLeft size={24} />
                        </button>
                        <button
                            onClick={nextImage}
                            className="gallery-nav-btn gallery-next"
                        >
                            <ChevronRight size={24} />
                        </button>

                        {/* Counter badge */}
                        <div className="gallery-counter">
                            {activeIndex + 1} / {images.length}
                        </div>
                    </>
                )}
            </div>

            {/* Thumbnails */}
            {images.length > 1 && (
                <div className="gallery-thumbs">
                    {images.map((img, i) => (
                        <button
                            key={i}
                            onClick={() => setActiveIndex(i)}
                            className={`gallery-thumb ${i === activeIndex ? 'active' : ''}`}
                        >
                            <img
                                src={img}
                                alt={`Thumbnail ${i + 1}`}
                            />
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
}
