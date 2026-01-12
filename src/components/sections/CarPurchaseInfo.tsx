'use client';

import { Car } from '../ui/CarCard';

interface CarPurchaseInfoProps {
    car: Car;
}

export function CarPurchaseInfo({ car }: CarPurchaseInfoProps) {
    const isEurope = car.country === 'Германия' || car.country === 'Европа';
    const isKorea = car.country === 'Корея';
    const isChina = car.country === 'Китай';
    const isUSA = car.country === 'США';

    return (
        <div className="car-info-sections">
            {/* How to Buy Section */}
            <div className="info-section">
                <h2 className="info-title">Как купить</h2>
                <div className="steps-list">
                    <div className="step-item">
                        <div className="step-num">1</div>
                        <div className="step-content">
                            <h3>Заявка на автомобиль</h3>
                            <p>Выберите понравившийся вам лот, например, тот в карточке которого вы сейчас находитесь. Нажмите кнопку «Цена под ключ» и оставьте ваши контакты.</p>
                        </div>
                    </div>
                    <div className="step-item">
                        <div className="step-num">2</div>
                        <div className="step-content">
                            <h3>Проверим автомобиль и цену</h3>
                            <p>Подтвердим, что лот доступен, быстро проверим фото и описание, зафиксируем цену продавца на площадке и согласуем детали: комплектацию, состояние, возможность торга и прочее.</p>
                        </div>
                    </div>
                    <div className="step-item">
                        <div className="step-num">3</div>
                        <div className="step-content">
                            <h3>Заключение договора</h3>
                            <p>Оформим договор с привязкой к идентификатору автомобиля и маршруту доставки. Вы получите счёт на предоплату. Все этапы и суммы — в понятной смете.</p>
                        </div>
                    </div>
                    <div className="step-item">
                        <div className="step-num">4</div>
                        <div className="step-content">
                            <h3>Покупка и оплата</h3>
                            <p>Оплата проходит только на счета наших компаний в стране продавца: Корея, Китай, Япония, Европа, США или Канада. Мы работаем напрямую, без посредников. После покупки пришлём фото и видео подтверждение.</p>
                        </div>
                    </div>
                    <div className="step-item">
                        <div className="step-num">5</div>
                        <div className="step-content">
                            <h3>Доставка</h3>
                            <p>Организуем перевозку от площадки в стране продавца до вашего города в РФ. Сообщим ориентировочные сроки каждого этапа и сделаем дополнительные фото в порту отправки. По желанию оформим страхование.</p>
                        </div>
                    </div>
                    <div className="step-item">
                        <div className="step-num">6</div>
                        <div className="step-content">
                            <h3>Таможня и оформление</h3>
                            <p>Растаможка, оформление СБКТС и ЭПТС — берём на себя. Все платежи и документы — в смете и в вашем личном чате.</p>
                        </div>
                    </div>
                    <div className="step-item">
                        <div className="step-num">7</div>
                        <div className="step-content">
                            <h3>Передача авто</h3>
                            <p>Передаём автомобиль и полный комплект документов в согласованном месте. По запросу поможем со страховкой, кредитом и детейлингом.</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Delivery Section */}
            <div className="info-section">
                <h2 className="info-title">
                    Доставка в РФ из {isEurope ? 'Европы' : isKorea ? 'Кореи' : isChina ? 'Китая' : isUSA ? 'США' : 'за рубежа'}
                </h2>
                <div className="delivery-card">
                    <p className="delivery-time">
                        <strong>Сроки от момента выкупа:</strong> от {isUSA ? '4-6' : isChina ? '3-5' : '2-4'} недель*
                    </p>
                    <p className="delivery-route">
                        <strong>Маршрут:</strong>
                        {isEurope && ' Вариант 1 — автовоз до клиента; Вариант 2 — загрузка в контейнер → морем до Санкт-Петербурга/Минска → автовоз до клиента.'}
                        {isKorea && ' Паром до Владивостока → Ж/Д или автовоз до вашего города.'}
                        {isUSA && ' Морем до Клайпеды/Поти/Владивостока → автовоз до РФ.'}
                        {isChina && ' Автовоз или Ж/Д в контейнере до вашего города.'}
                        {!isEurope && !isKorea && !isUSA && !isChina && ' Индивидуальный маршрут в зависимости от страны.'}
                    </p>
                    <p>Фото и видео фиксация на каждом этапе.</p>
                    <p>Тип транспорта: авто, мото, квадро, лодки — считаем «под ключ».</p>
                    <p className="delivery-note">*Сроки ориентировочные и зависят от сезона, порта и очереди на погрузку.</p>
                </div>
            </div>

            {/* Payment Section */}
            <div className="info-section">
                <h2 className="info-title">Как проходит процесс оплаты</h2>
                <div className="payment-grid">
                    <div className="payment-item">
                        <h3>Официально по договору</h3>
                        <p>Выставляем счёт и фиксируем этапы в калькуляции и договоре.</p>
                    </div>
                    <div className="payment-item">
                        <h3>Реквизиты для оплаты</h3>
                        <p>Безналичный перевод на счета наших компаний в стране продавца (США/Европа/Корея/Китай). Мы — прямой импортер, без посредников.</p>
                    </div>
                    <div className="payment-item">
                        <h3>Этапность</h3>
                        <p>Оплату делим на шаги: выкуп лота, доставка, таможенное оформление и услуги. Суммы и сроки — в вашей калькуляции.</p>
                    </div>
                    <div className="payment-item">
                        <h3>Подтверждения</h3>
                        <p>После каждого платежа предоставляем подтверждение и информируем о статусе этапов.</p>
                    </div>
                    <div className="payment-item">
                        <h3>Безопасность</h3>
                        <p>Актуальные реквизиты направляет менеджер в сопроводительном письме.</p>
                    </div>
                    <div className="payment-item">
                        <h3>Возможны отличия</h3>
                        <p>Последовательность и реквизиты зависят от страны/площадки и маршрута — менеджер подскажет конкретно по этому лоту.</p>
                    </div>
                </div>
                <div className="payment-footer">
                    <p>Есть вопросы по оплате? Нажмите «Цена под ключ» — мы быстро всё проясним и пришлём счёт.</p>
                </div>
            </div>
        </div>
    );
}
