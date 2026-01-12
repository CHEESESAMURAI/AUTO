'use client';

import { useState, useMemo } from 'react';
import { Car } from '@/components/ui/CarCard';
import { mockCars } from '@/lib/mock-data';
import { CarCard } from '../ui/CarCard';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';

interface CatalogProps {
    initialCars: Car[];
}

export function Catalog({ initialCars }: CatalogProps) {
    const [filters, setFilters] = useState({
        countries: [] as string[],
        bodyTypes: [] as string[],
        fuels: [] as string[],
        year: { min: '', max: '' },
        price: { min: '', max: '' },
    });

    const toggleFilter = (category: 'countries' | 'bodyTypes' | 'fuels', value: string) => {
        setFilters(prev => ({
            ...prev,
            [category]: prev[category].includes(value)
                ? prev[category].filter(item => item !== value)
                : [...prev[category], value]
        }));
    };

    const handleRangeChange = (category: 'year' | 'price', field: 'min' | 'max', value: string) => {
        setFilters(prev => ({
            ...prev,
            [category]: { ...prev[category], [field]: value }
        }));
    };

    const resetFilters = () => {
        setFilters({
            countries: [],
            bodyTypes: [],
            fuels: [],
            year: { min: '', max: '' },
            price: { min: '', max: '' },
        });
    };

    const uniqueValues = useMemo(() => {
        return {
            countries: Array.from(new Set(initialCars.map(c => c.country))).sort(),
            bodyTypes: Array.from(new Set(initialCars.map(c => c.bodyType || 'Unknown'))).filter(x => x !== 'Unknown').sort(),
            fuels: Array.from(new Set(initialCars.map(c => c.fuel))).sort()
        };
    }, [initialCars]);

    const filteredCars = useMemo(() => {
        return initialCars.filter(car => {
            // Country
            if (filters.countries.length > 0 && !filters.countries.includes(car.country)) return false;

            // Body Type
            if (filters.bodyTypes.length > 0 && (!car.bodyType || !filters.bodyTypes.includes(car.bodyType))) return false;

            // Fuel
            if (filters.fuels.length > 0 && !filters.fuels.includes(car.fuel)) return false;

            // Price
            if (filters.price.min && car.price < Number(filters.price.min)) return false;
            if (filters.price.max && car.price > Number(filters.price.max)) return false;

            // Year
            if (filters.year.min && car.year < Number(filters.year.min)) return false;
            if (filters.year.max && car.year > Number(filters.year.max)) return false;

            return true;
        });
    }, [initialCars, filters]);

    return (
        <div className="container catalog-container">
            <aside className="catalog-sidebar">
                <div className="flex justify-between items-center mb-4">
                    <h2 className="text-xl font-bold text-white">Фильтры</h2>
                    <Button
                        variant="ghost"
                        size="sm"
                        onClick={resetFilters}
                        style={{ color: 'var(--accent-gold)', padding: '4px 8px', height: 'auto', fontSize: '14px' }}
                    >
                        Сбросить
                    </Button>
                </div>

                {/* Price */}
                <div className="filter-group">
                    <h3 className="filter-title">Цена (₽)</h3>
                    <div className="filter-range">
                        <Input
                            placeholder="От"
                            type="number"
                            className="text-sm bg-[var(--bg-tertiary)]"
                            value={filters.price.min}
                            onChange={(e) => handleRangeChange('price', 'min', e.target.value)}
                        />
                        <Input
                            placeholder="До"
                            type="number"
                            className="text-sm bg-[var(--bg-tertiary)]"
                            value={filters.price.max}
                            onChange={(e) => handleRangeChange('price', 'max', e.target.value)}
                        />
                    </div>
                </div>

                {/* Year */}
                <div className="filter-group">
                    <h3 className="filter-title">Год выпуска</h3>
                    <div className="filter-range">
                        <Input
                            placeholder="От"
                            type="number"
                            className="text-sm bg-[var(--bg-tertiary)]"
                            value={filters.year.min}
                            onChange={(e) => handleRangeChange('year', 'min', e.target.value)}
                        />
                        <Input
                            placeholder="До"
                            type="number"
                            className="text-sm bg-[var(--bg-tertiary)]"
                            value={filters.year.max}
                            onChange={(e) => handleRangeChange('year', 'max', e.target.value)}
                        />
                    </div>
                </div>

                {/* Country */}
                <div className="filter-group">
                    <h3 className="filter-title">Страна</h3>
                    <div className="filter-options">
                        {uniqueValues.countries.map(country => (
                            <label key={country} className="filter-checkbox">
                                <input
                                    type="checkbox"
                                    checked={filters.countries.includes(country)}
                                    onChange={() => toggleFilter('countries', country)}
                                />
                                {country}
                            </label>
                        ))}
                    </div>
                </div>

                {/* Body Type */}
                <div className="filter-group">
                    <h3 className="filter-title">Кузов</h3>
                    <div className="filter-options filter-options-scroll">
                        {uniqueValues.bodyTypes.map(type => (
                            <label key={type} className="filter-checkbox">
                                <input
                                    type="checkbox"
                                    checked={filters.bodyTypes.includes(type)}
                                    onChange={() => toggleFilter('bodyTypes', type)}
                                />
                                {type}
                            </label>
                        ))}
                    </div>
                </div>

                {/* Fuel */}
                <div className="filter-group">
                    <h3 className="filter-title">Двигатель</h3>
                    <div className="filter-options">
                        {uniqueValues.fuels.map(fuel => (
                            <label key={fuel} className="filter-checkbox">
                                <input
                                    type="checkbox"
                                    checked={filters.fuels.includes(fuel)}
                                    onChange={() => toggleFilter('fuels', fuel)}
                                />
                                {fuel}
                            </label>
                        ))}
                    </div>
                </div>

                <Button
                    variant="primary"
                    className="w-full mt-4"
                    onClick={() => {
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                >
                    Показать {filteredCars.length} авто
                </Button>
            </aside>

            <div className="catalog-grid-section">
                <div className="catalog-header">
                    <h1 style={{ fontSize: '32px', fontWeight: 'bold' }}>Каталог автомобилей</h1>
                    <span style={{ color: 'var(--text-muted)' }}>Найдено {filteredCars.length} авто</span>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '24px' }}>
                    {filteredCars.length > 0 ? (
                        filteredCars.map(car => (
                            <CarCard key={car.id} car={car} />
                        ))
                    ) : (
                        <div className="col-span-full text-center py-12 text-gray-500">
                            <p className="text-xl mb-2">По вашему запросу ничего не найдено</p>
                            <Button variant="outline" onClick={resetFilters}>Сбросить фильтры</Button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
