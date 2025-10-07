import { useState } from 'react'
import './Section3.css'
import photo1 from '..//assets/AP.png'
import photo2 from '..//assets/AGTECH.png'
import { Link } from 'react-router-dom'

export default function Section3() {
  const [count, setCount] = useState(0)

  return (
  <>
  <section className='own-brands'>
      <div className='container'>
        <h1>СОБСТВЕННЫЕ ТОРГОВЫЕ МАРКИ</h1>
        
        <div className='brands-container'>
          
          
          <div className='brand-item'>
            <div className='brand-content'>
              <div className='image-part'>
                
                <img src={photo2} alt='Автохимия AG-Tech' className='logo' />
              </div>
              <div className='text-part'>
                <Link to={'/agi'}>Автохимия AG-Tech</Link>
                <p>Для современного мира разбавленное изрядной долей эмпатии, рациональное мышление создаёт предпосылки для поставленных обществом задач.</p>
              </div>
            </div>
          </div>

          
          <div className='brand-item'>
            <div className='brand-content'>
              <div className='image-part'>
                
                <img src={photo1} alt='Автохимия AP' className='logo' />
              </div>
              <div className='text-part'>
                <h2>Автохимия AP</h2>
                <p>Для современного мира разбавленное изрядной долей эмпатии, рациональное мышление создаёт предпосылки для поставленных обществом задач.</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  </>
  )
}