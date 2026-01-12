export default function AboutPage() {
    return (
        <div className="container content-page">
            <h1 className="page-title">О компании AutoImport</h1>
            <p className="page-lead">
                Мы — команда экспертов по международной логистике и автоподбору. Наша цель — сделать покупку премиального автомобиля из-за рубежа простой, безопасной и выгодной для каждого клиента.
            </p>

            <div className="info-grid content-section">
                <div className="info-card">
                    <div style={{ fontSize: '48px', fontWeight: 'bold', color: 'var(--accent-gold)', marginBottom: '8px' }}>5+</div>
                    <p>Лет опыта на рынке импорта автомобилей</p>
                </div>
                <div className="info-card">
                    <div style={{ fontSize: '48px', fontWeight: 'bold', color: 'var(--accent-gold)', marginBottom: '8px' }}>1200+</div>
                    <p>Доставленных автомобилей счастливым клиентам</p>
                </div>
                <div className="info-card">
                    <div style={{ fontSize: '48px', fontWeight: 'bold', color: 'var(--accent-gold)', marginBottom: '8px' }}>3</div>
                    <p>Офиса: Москва, Владивосток, Сеул</p>
                </div>
            </div>

            <div className="content-section">
                <h2>Почему нам доверяют</h2>
                <div className="info-grid">
                    <div>
                        <h3>Честные цены</h3>
                        <p className="text-secondary">Мы не скрываем комиссии. Вы видите все расходы: инвойс аукциона, логистику, таможенные платежи. Работаем по фиксированной ставке.</p>
                    </div>
                    <div>
                        <h3>Юридическая чистота</h3>
                        <p className="text-secondary">Работаем строго по договору. Гарантируем чистоту документов и юридическую безопасность сделки.</p>
                    </div>
                    <div>
                        <h3>Техническая гарантия</h3>
                        <p className="text-secondary">Тщательно проверяем каждый автомобиль перед покупкой. Предоставляем детальные фото- и видеоотчеты дефектовки.</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
