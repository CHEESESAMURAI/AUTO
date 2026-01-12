'use client';

import { useState, useMemo } from 'react';
import { Calculator as CalcIcon, Info } from 'lucide-react';

export function Calculator() {
    // State
    const [price, setPrice] = useState<number>(30000);
    const [currency, setCurrency] = useState<'USD' | 'EUR' | 'CNY' | 'KRW'>('USD');
    const [age, setAge] = useState<'0-3' | '3-5' | '5-7'>('0-3');
    const [volume, setVolume] = useState<number>(2000); // cc
    const [engineType, setEngineType] = useState<'petrol' | 'diesel' | 'electric'>('petrol');

    // Exchange Rates (Mock)
    const rates = {
        USD: 92.5,
        EUR: 101.2,
        CNY: 12.8,
        KRW: 0.071,
        EUR_USD: 1.09 // 1 EUR = 1.09 USD
    };

    // Calculation Logic
    const result = useMemo(() => {
        // 1. Convert Car Price to RUB and EUR (for duty calculation steps)
        const priceRUB = price * rates[currency];
        const priceEUR = currency === 'EUR' ? price : (price * rates[currency]) / rates.EUR;

        // 2. Customs Duty (Approximation for individual import)
        let dutyEUR = 0;

        if (engineType === 'electric') {
            dutyEUR = priceEUR * 0.15; // 15% for electric (simplified)
        } else {
            if (age === '0-3') {
                // ~48% of value but not less than X EUR/cc
                // Simplified to 48% for demo beauty
                dutyEUR = priceEUR * 0.48;
            } else if (age === '3-5') {
                // Rates based on volume
                let rate = 1.5;
                if (volume > 1000) rate = 1.7;
                if (volume > 1500) rate = 2.5;
                if (volume > 1800) rate = 2.7;
                if (volume > 2300) rate = 3.0;
                if (volume > 3000) rate = 3.6;
                dutyEUR = volume * rate;
            } else {
                // Older than 5 (5-7)
                let rate = 3.0;
                if (volume > 1000) rate = 3.2;
                if (volume > 1500) rate = 3.5;
                if (volume > 1800) rate = 4.8;
                if (volume > 2300) rate = 5.0;
                if (volume > 3000) rate = 5.7;
                dutyEUR = volume * rate;
            }
        }

        const dutyRUB = dutyEUR * rates.EUR;

        // 3. Recycling and Registration (Approx)
        const utilFeeRUB = age === '0-3' ? 3400 : 5200; // Personal use rate
        const registrationRUB = 55000; // Brokers, registration documents etc.
        const deliveryRUB = 250000; // Average delivery

        const totalRUB = priceRUB + dutyRUB + utilFeeRUB + registrationRUB + deliveryRUB;

        return {
            duty: Math.round(dutyRUB),
            util: Math.round(utilFeeRUB),
            bg: Math.round(registrationRUB),
            delivery: Math.round(deliveryRUB),
            total: Math.round(totalRUB)
        };
    }, [price, currency, age, volume, engineType]);

    // Formatters
    const formatRUB = (val: number) => new Intl.NumberFormat('ru-RU', { style: 'currency', currency: 'RUB', maximumFractionDigits: 0 }).format(val);

    return (
        <section className="calculator-section" id="calculate">
            <div className="container">
                <div className="calculator-container">

                    {/* Left: Text & Info */}
                    <div className="calculator-info">
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
                            <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-gold">
                                <CalcIcon size={24} color="var(--accent-gold)" />
                            </div>
                            <h2 className="text-3xl font-bold">Таможенный калькулятор</h2>
                        </div>
                        <p className="text-gray-400 mb-8 max-w-md">
                            Рассчитайте полную стоимость автомобиля с учётом всех расходов: стоимость авто, таможенная пошлина, утильсбор, доставка и оформление документов.
                        </p>

                        <div className="calc-result animate-fade-in">
                            <div className="result-total-label">Итоговая стоимость «под ключ»:</div>
                            <div className="result-total">{formatRUB(result.total)}</div>

                            <div style={{ marginTop: '24px' }}>
                                <div className="result-row">
                                    <span>Стоимость авто</span>
                                    <span>{formatRUB(price * rates[currency])}</span>
                                </div>
                                <div className="result-row">
                                    <span>Таможенная пошлина</span>
                                    <span>{formatRUB(result.duty)}</span>
                                </div>
                                <div className="result-row">
                                    <span>Утильсбор и оформление</span>
                                    <span>{formatRUB(result.util + result.bg)}</span>
                                </div>
                                <div className="result-row">
                                    <span>Доставка (средняя)</span>
                                    <span>{formatRUB(result.delivery)}</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right: Controls */}
                    <div className="calculator-panel">
                        <div className="calc-grid">
                            <div className="calc-full">
                                <label className="calc-label">Стоимость автомобиля</label>
                                <div style={{ display: 'flex', gap: '8px' }}>
                                    <input
                                        type="number"
                                        className="calc-input"
                                        value={price}
                                        onChange={(e) => setPrice(Number(e.target.value))}
                                    />
                                    <select
                                        className="calc-select"
                                        style={{ width: '100px' }}
                                        value={currency}
                                        onChange={(e) => setCurrency(e.target.value as any)}
                                    >
                                        <option value="USD">USD $</option>
                                        <option value="EUR">EUR €</option>
                                        <option value="CNY">CNY ¥</option>
                                        <option value="KRW">KRW ₩</option>
                                    </select>
                                </div>
                            </div>

                            <div className="calc-full">
                                <label className="calc-label">Возраст автомобиля</label>
                                <div className="segment-control">
                                    <button
                                        className={`segment-btn ${age === '0-3' ? 'active' : ''}`}
                                        onClick={() => setAge('0-3')}
                                    >
                                        до 3 лет
                                    </button>
                                    <button
                                        className={`segment-btn ${age === '3-5' ? 'active' : ''}`}
                                        onClick={() => setAge('3-5')}
                                    >
                                        3 - 5 лет
                                    </button>
                                    <button
                                        className={`segment-btn ${age === '5-7' ? 'active' : ''}`}
                                        onClick={() => setAge('5-7')}
                                    >
                                        5 - 7 лет
                                    </button>
                                </div>
                            </div>

                            <div>
                                <label className="calc-label">Тип двигателя</label>
                                <select
                                    className="calc-select"
                                    value={engineType}
                                    onChange={(e) => setEngineType(e.target.value as any)}
                                >
                                    <option value="petrol">Бензин</option>
                                    <option value="diesel">Дизель</option>
                                    <option value="electric">Электро</option>
                                </select>
                            </div>

                            <div>
                                <label className="calc-label">Объем (см³): {volume}</label>
                                <input
                                    type="number"
                                    className="calc-input"
                                    value={volume}
                                    onChange={(e) => setVolume(Number(e.target.value))}
                                    disabled={engineType === 'electric'}
                                />
                            </div>

                            <div className="calc-full range-container">
                                <input
                                    type="range"
                                    min="600"
                                    max="6000"
                                    step="100"
                                    className="range-slider"
                                    value={volume}
                                    onChange={(e) => setVolume(Number(e.target.value))}
                                    disabled={engineType === 'electric'}
                                />
                            </div>
                        </div>

                        <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.4)', display: 'flex', gap: '8px', marginTop: '16px' }}>
                            <Info size={16} />
                            <span>Расчет является приблизительным и не является публичной офертой. Для точного расчета обратитесь к менеджеру.</span>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}
