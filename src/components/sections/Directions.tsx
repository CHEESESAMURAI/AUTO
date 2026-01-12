import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

const directions = [
    {
        id: 'usa',
        country: 'США',
        image: '/images/directions/usa.png',
        desc: 'Выгода до 40%. Максимальная комплектация, прозрачная история.',
        link: '/catalog?country=usa'
    },
    {
        id: 'germany',
        country: 'Германия',
        image: '/images/directions/germany.jpg',
        desc: 'Европейское качество. НДС -19%. Быстрая логистика.',
        link: '/catalog?country=germany'
    },
    {
        id: 'korea',
        country: 'Корея',
        image: '/images/directions/korea.png',
        desc: 'Надежные дизельные авто. Быстрая доставка (2-4 недели).',
        link: '/catalog?country=korea'
    },
    {
        id: 'china',
        country: 'Китай',
        image: '/images/directions/china.png',
        desc: 'Новые технологии и электрокары. Минимальный пробег.',
        link: '/catalog?country=china'
    }
];

export function Directions() {
    return (
        <section className="directions">
            <div className="container">
                <div style={{ textAlign: 'center', marginBottom: '40px' }}>
                    <h2 style={{ fontSize: '40px', marginBottom: '16px' }}>География импорта</h2>
                    <p style={{ color: 'var(--text-secondary)' }}>
                        Мы работаем с ключевыми мировыми рынками, чтобы найти для вас лучший автомобиль.
                    </p>
                </div>

                <div className="directions-grid">
                    {directions.map((dir) => (
                        <div key={dir.id} className="direction-card group">
                            <img
                                src={dir.image}
                                alt={dir.country}
                                className="direction-bg"
                            />
                            <div className="direction-overlay" />

                            <div className="direction-content">
                                <h3 className="direction-title">{dir.country}</h3>
                                <p className="direction-desc">{dir.desc}</p>
                                <Link href={dir.link} className="direction-link">
                                    Смотреть авто <ArrowRight size={16} />
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
