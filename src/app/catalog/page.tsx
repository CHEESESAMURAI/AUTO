import { mockCars } from '@/lib/mock-data';
import { Catalog } from '@/components/sections/Catalog';

export default function CatalogPage() {
    return <Catalog initialCars={mockCars} />;
}
