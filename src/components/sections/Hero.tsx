import { Button } from '../ui/Button';

export function Hero() {
    return (
        <section className="hero-section">
            {/* Background Placeholder - ideally video */}
            <div
                className="hero-video-bg"
            ></div>

            <div className="container hero-content animate-fade-in">
                <h1 className="hero-title">
                    Автомобили из США, Германии и Кореи под ключ
                </h1>
                <p className="hero-subtitle">
                    Профессиональный подбор, выкуп и доставка автомобилей премиум-класса в Россию.
                    Полная прозрачность сделки и фиксированная стоимость.
                </p>

                <div className="hero-actions">
                    <Button size="lg" variant="primary">Подобрать авто</Button>
                    <Button size="lg" variant="outline">Рассчитать стоимость</Button>
                </div>
            </div>
        </section>
    );
}
