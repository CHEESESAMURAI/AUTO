import { Button } from '@/components/ui/Button';
import { LeadForm } from '@/components/sections/LeadForm';

export default function ProcessPage() {
    return (
        <div className="container content-page">
            <h1 className="page-title">Как происходит импорт автомобиля</h1>
            <p className="page-lead">
                Мы берем на себя все этапы: от подбора лота на аукционе до вручения ключей и документов в вашем городе.
                Весь процесс абсолютно прозрачен.
            </p>

            <div className="timeline">
                <div className="timeline-item">
                    <div className="timeline-marker"></div>
                    <h2>1. Заявка и договор</h2>
                    <p className="text-secondary">
                        Вы оставляете заявку, мы связываемся для уточнения деталей. Подписываем официальный договор, где фиксируем бюджет и параметры авто.
                    </p>
                </div>

                <div className="timeline-item">
                    <div className="timeline-marker"></div>
                    <h2>2. Подбор и покупка</h2>
                    <p className="text-secondary">
                        Наши эксперты ищут варианты на закрытых аукционах США, Европы или Кореи. Присылаем вам отчеты. После согласования выкупаем лот.
                    </p>
                </div>

                <div className="timeline-item">
                    <div className="timeline-marker"></div>
                    <h2>3. Оплата инвойса</h2>
                    <p className="text-secondary">
                        Вы оплачиваете стоимость автомобиля напрямую продавцу (SWIFT-перевод). Это гарантирует прозрачность цены без наценок посредников.
                    </p>
                </div>

                <div className="timeline-item">
                    <div className="timeline-marker"></div>
                    <h2>4. Логистика и Таможня</h2>
                    <p className="text-secondary">
                        Доставляем авто в порт, грузим на судно. По прибытии в Россию проходим таможенную очистку, получаем ЭПТС и СБКТС.
                    </p>
                </div>

                <div className="timeline-item">
                    <div className="timeline-marker"></div>
                    <h2>5. Выдача</h2>
                    <p className="text-secondary">
                        Автомобиль готов к постановке на учет. Передаем его вам лично или отправляем автовозом в ваш город.
                    </p>
                </div>
            </div>

            <div style={{ margin: '80px 0', textAlign: 'center' }}>
                <h2>Готовы начать?</h2>
                <Button size="lg" className="mt-4">Оставить заявку на подбор</Button>
            </div>

            <LeadForm />
        </div>
    );
}
