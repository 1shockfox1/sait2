import './Section5.css'
import photo1 from '../assets/frame 27.png'
import photo2 from '../assets/boots.png'
import photo3 from '../assets/bricks.png'
import photo4 from '../assets/brush.png'
import photo5 from '../assets/car.png'
import photo6 from '../assets/cosmetic.png'
import photo7 from '../assets/car-cosm.png'
import photo8 from '../assets/car-cosm.png'
import photo9 from '../assets/car-cosm.png'
import photo10 from '../assets/car-cosm.png'

export default function Section5(){
    return(
        <section className="section">
            <div className='main'>
                <h2 className='title_partner'>Производим аэрозольную продукцию для разных сфер</h2>
                <div>
<ul>
                    <li>
                        <img className='logo' src={photo2} alt="" />
                        <p>Химические производства</p>
                    </li>
                    <li>
                        <img className='logo' src={photo3} alt="" />
                        <p>Автомойки</p>
                    </li>
                    <li>
                       <img className='logo' src={photo4} alt="" />
                        <p>Пищевая продукция</p>
                    </li>
                    <li>
                       <img className='logo' src={photo5} alt="" />
                        <p>Лаки и краски</p>
                    </li>
                    
                </ul>
                <ul><li>
                        <img className='logo' src={photo6} alt="" />
                        <p>Косметические средства</p>
                    </li>
                    <li>
                        <img className='logo' src={photo7} alt="" />
                        <p>Автомобильная косметика</p>
                    </li>
                    <li>
                        <img className='logo' src={photo8} alt="" />
                        <p>Косметика по уходу за одеждой</p>
                    </li>
                    <li>
                        <img className='logo' src={photo9} alt="" />
                        <p>Косметика по уходу за обувью</p>
                    </li>
                    <li>
                       <img className='logo' src={photo10} alt="" />
                        <p>Строительные материалы</p>
                    </li>
                    <li>
                        <img className='logo' src={photo10} alt="" />
                        <p>И многих других</p>
                    </li></ul>
                </div>
                
            </div>
            <img className='p_pic' src={photo1} alt="" />
        </section>
    )
}