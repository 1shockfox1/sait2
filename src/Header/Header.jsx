import { useState } from 'react'
import './Header.css'
import photo1 from '../assets/logo.png'
import photo2 from '../assets/phone.png'
import ikon1  from '../assets/Frame 33.png'
import ikon2  from '../assets/Frame 34.png'
import ikon3  from '../assets/Frame 35.png'
import ikon4  from '../assets/Frame 36.png'
import ikon5  from '../assets/Frame 37.png'
import { Link } from 'react-router-dom'
 

function Header() {
  const [count, setCount] = useState(0)

  return (
    <>
    <header>
      <nav>
        <Link to={'/'}>
       <img className='img1' src={photo1} />
       </Link>
       <ul className='countkomp'>
        <li>

          <Link to={'about'} className='komp'>О компании</Link>
        </li>
        <li>
          <Link to={'contract_product'} className='komp'>Контрактное производство</Link>
        </li>
        <li>
          <Link to = {'marki'} className='komp'>Собственные торговые марки</Link>
        </li>
        <li>
          <Link to={'blog'} className='komp'>Новости</Link>
        </li>
        <li>
          <Link to = {'contact'} className='komp'>Контакты</Link>
        </li>
       </ul>
       <div className='ph'>
        <img src={photo2} alt="" />
        <p className='phone'>+7 (499) 686-10-14</p>
       </div>
       <button className='kons'>Получить консультацию</button>
      </nav>
      <div className='contm'>
        <h1 className='texttop'>Комплексное обеспечение товарами и расходными материалами бизнеса</h1>
        <p className='textbot'>Высокий уровень вовлечения представителей целевой аудитории является четким
          доказательством простого факта: высококачественный прототип будущего проекта
          напрямую зависит от анализа существующих паттернов поведения.</p>
         <button className='kons'>Получить консультацию</button> 
      </div>
      <footer className='foot'>
        <div className='rabbox'>
          <img src={ikon1} alt="" />
          <p className='textfot'>Непрерывная работа 
            c 2017 года</p>
        </div>
        <div className='rabbox'>
          <img src={ikon2} alt="" />
          <p className='textfot'> Вся продукция
            сертифицирована</p>
        </div>
        <div className='rabbox'>
          <img src={ikon3} alt="" />
          <p className='textfot'>Контроль качества
            на всех этапах</p>
        </div>
        <div className='rabbox'>
          <img src={ikon4} alt="" />
          <p className='textfot'> Возможны поставки
            по всей России</p>
        </div>
        <div className='rabbox'>
          <img src={ikon5} alt="" />
          <p className='textfot'>Оперативное
            производство</p>
        </div>
      </footer>
    </header>
    </>
  )
}
export default Header