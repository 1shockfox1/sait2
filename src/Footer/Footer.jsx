import './Footer.css'
import Logo from '../assets/logi.png'
import { Link } from 'react-router-dom'

export default function Footer(){
    return(
        <footer>
            <ul className="sl">
                 <a href="/"><img src={Logo} alt="" /></a>
                <p>+7 (499) 686-10-14</p>
                <p>г. Мосвка, Холодильный пер. 4к1с8</p>
                <p>a.dragunov@tdaliance.ru</p>
            </ul>
            <div className='foin'>
                <ul>
                    <li>
                        <a href="#">Контрактное производство</a>
                    </li>
                    <li>
                        <Link to = 'avto' href="#">Автомобильная химия</Link>
                    </li>
                    <li>
                        <a href="#">Бытовая химия</a>
                    </li>
                    <li>
                        <a href="#">Дезинфицирующие средства</a>
                    </li>
                </ul>
                <ul>
                <li>
                        <a href="#">Пищевые аэрозоли</a>
                    </li>
                    <li>
                        <a href="#">Косметическая продукция</a>
                    </li>
                    <li>
                        <a href="#">Краски аэрозольные</a>
                    </li>
                </ul>
                <ul>
                <li>
                        <a href="#">Собственные марки</a>
                    </li>
                    <li>
                        <a href="#">Автохимия AG-Tech</a>
                    </li>
                    <li>
                        <a href="#">Автохимия AP</a>
                    </li>
                </ul>
                <ul>
                <li>
                        <a href="#">О компании</a>
                    </li>
                    <li>
                        <a href="#">Новости</a>
                    </li>
                    <li>
                        <a href="#">Контакты</a>
                    </li>
                </ul>
            </div>
            <ul className="sl">
                <p>© 2022 «Aliance Production». Все права защищены.</p>
                <Link to = {'konetc'}>Политики конфиденциальности</Link>
                <p>Сделано в</p>
            </ul>
        </footer>
    )
}