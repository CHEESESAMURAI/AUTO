import Link from 'next/link';

export function Footer() {
    return (
        <footer className="site-footer">
            <div className="container">
                <div className="footer-grid">
                    <div className="footer-col">
                        <Link href="/" className="logo" style={{ marginBottom: '16px', display: 'block' }}>
                            Auto<span>Import</span>
                        </Link>
                        <p style={{ color: 'var(--text-muted)', fontSize: '14px', lineHeight: '1.6' }}>
                            Профессиональный импорт автомобилей из США, Германии и Кореи. Честность, прозрачность и премиальный сервис.
                        </p>
                    </div>

                    <div className="footer-col">
                        <h4>Навигация</h4>
                        <ul className="footer-links">
                            <li><Link href="/catalog">Каталог авто</Link></li>
                            <li><Link href="/process">Как мы работаем</Link></li>
                            <li><Link href="/about">О компании</Link></li>
                            <li><Link href="/contacts">Контакты</Link></li>
                        </ul>
                    </div>

                    <div className="footer-col">
                        <h4>Каталог</h4>
                        <ul className="footer-links">
                            <li><Link href="/catalog?country=usa">Авто из США</Link></li>
                            <li><Link href="/catalog?country=de">Авто из Германии</Link></li>
                            <li><Link href="/catalog?country=kr">Авто из Кореи</Link></li>
                            <li><Link href="/catalog/china">Авто из Китая</Link></li>
                        </ul>
                    </div>

                    <div className="footer-col">
                        <h4>Контакты</h4>
                        <ul className="footer-links">
                            <li><a href="tel:+79990000000">+7 (999) 000-00-00</a></li>
                            <li><a href="mailto:info@autoimport.ru">info@autoimport.ru</a></li>
                            <li>Москва, Пресненская наб., 12</li>
                        </ul>
                    </div>
                </div>

                <div className="footer-bottom">
                    <div>© {new Date().getFullYear()} AutoImport. Все права защищены.</div>
                    <div>Политика конфиденциальности</div>
                </div>
            </div>
        </footer>
    );
}
