import { FileText, Search, Gavel, Ship, Key } from 'lucide-react';

export function ProcessSteps() {
    const steps = [
        {
            num: '01',
            title: 'Заявка',
            desc: 'Обсуждаем ваши предпочтения и бюджет. Заключаем официальный договор и фиксируем условия.',
            icon: <FileText size={32} />
        },
        {
            num: '02',
            title: 'Подбор',
            desc: 'Ищем лучшие варианты на закрытых аукционах США, Европы и Кореи. Проверяем историю.',
            icon: <Search size={32} />
        },
        {
            num: '03',
            title: 'Покупка',
            desc: 'Участвуем в торгах или выкупаем авто у дилера. Оплачиваем инвойс напрямую продавцу.',
            icon: <Gavel size={32} />
        },
        {
            num: '04',
            title: 'Логистика',
            desc: 'Бережно доставляем автомобиль в порт, страхуем на всех этапах и отправляем в РФ.',
            icon: <Ship size={32} />
        },
        {
            num: '05',
            title: 'Выдача',
            desc: 'Проходим таможенную очистку, оформляем все документы (СБКТС, ЭПТС) и вручаем ключи.',
            icon: <Key size={32} />
        },
    ];

    return (
        <section className="process-section">
            <div className="container">
                <div style={{ textAlign: 'center', marginBottom: '40px' }}>
                    <h2 className="section-title">Как мы работаем</h2>
                    <p className="section-subtitle">Прозрачный процесс покупки автомобиля: от заявки до получения ключей.</p>
                </div>

                <div className="process-timeline">
                    {steps.map((step) => (
                        <div key={step.num} className="process-step">
                            <div className="step-number-container">
                                <span className="step-number">{step.num}</span>
                            </div>

                            <div className="step-card group">
                                <div className="step-icon text-gold transition-colors duration-300 group-hover:text-white">
                                    {step.icon}
                                </div>
                                <h3 className="step-title">{step.title}</h3>
                                <p className="step-desc">{step.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
