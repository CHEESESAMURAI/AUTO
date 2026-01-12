import Link from 'next/link';
import { CarCard } from '../ui/CarCard';
import { Button } from '../ui/Button';
import { mockCars } from '@/lib/mock-data';

export function CatalogPreview() {
    // Show first 3 or 6 cars
    const previewCars = mockCars.slice(0, 3);

    return (
        <section className="container py-16" style={{ padding: '80px 24px' }}>
            <div className="flex justify-between items-end mb-12" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '48px' }}>
                <div>
                    <h2 className="section-title text-left" style={{ textAlign: 'left', marginBottom: '8px' }}>Актуальные предложения</h2>
                    <p className="text-secondary">Автомобили в наличии и под заказ из США, Европы и Кореи.</p>
                </div>
                <Link href="/catalog">
                    <Button variant="outline">Смотреть весь каталог</Button>
                </Link>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: '32px' }}>
                {previewCars.map(car => (
                    <CarCard key={car.id} car={car} />
                ))}
            </div>
        </section>
    );
}
