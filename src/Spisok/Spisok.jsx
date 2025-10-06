import style from './Spisok.module.css'

export default function Spisok(){
    return(
       <section className={style.glavnoe}>
        <h1 className={style.bol}>Виды автохимии</h1>
    
    <p className={style.ip}>Но современная методология разработки позволяет оценить значение прогресса профессионального сообщества. Есть над чем задуматься: 
        тщательные исследования конкурентов набирают популярность среди определенных слоев населения, 
        а значит, должны быть ассоциативно распределены по отраслям.</p>

    <div className={style.divan}>
    <ul className={style.uli}>
        <li className={style.liy} >Антискотч</li>
        <li className={style.liy}>Многоцелевая смазк2</li>
        <li className={style.liy}>Жидкий ключ</li>
        <li className={style.liy}>Высокотемпературная смазка</li>
        <li className={style.liy}>Высокотемпературная смазка</li>
    </ul>
    
    <ul className={style.uli}>
        <li className={style.liy}>Силиконовая смазка</li>
        <li className={style.liy}>Цепная смазка</li>
        <li className={style.liy}>Медная смазка</li>
        <li className={style.liy}>Графитовая смазка</li>
        <li className={style.liy}>Очиститель кондиционера пенный</li>
    </ul>
    
    <ul className={style.uli}>
        <li className={style.liy}>Очиститель тормозных дисков</li>
        <li className={style.liy}>Очиститель битумных пятен</li>
        <li className={style.liy}>Очиститель кондционера</li>
        <li className={style.liy}>Очиститель дросельной заслонки</li>
        <li className={style.liy}>Очиститель обивки</li>
    </ul>
    
    <ul className={style.uli}>
        <li className={style.liy}>Тефлоновая смазка</li>
        <li className={style.liy}>Очиститель двигателя</li>
        <li className={style.liy}>Универсальный очиститель</li>
        <li className={style.liy}>Чернитель шин </li>
        <li className={style.liy}>Чернитель шин + очистка</li>
    </ul>
    </div>
       </section>
    )
}