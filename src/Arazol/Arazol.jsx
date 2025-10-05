import './Arazol.css'
import { levi_icon, pravi_icon } from '../arazol.js'

export default function Arazol(){
    const levi = levi_icon.map((index)=>
        <li>
            <img src={index.image} alt="" />
            <p>{index.text}</p>
        </li>
    )
    const pravi = pravi_icon.map((index)=>
        <li key={index}>
            <img src={index.image} alt="" />
            <p>{index.text}</p>
        </li>
    )
    return(
        <section className="Section">
            <div className='main'>
                <div className="title_block_blue">
                            <div className='title_block_blue_div'></div>
                            <h3 >Производим аэрозольную продукцию для разных сфер</h3>
                        </div>
                <div className='pul'>
                        <ul className='uc'>
                        {pravi}
                         </ul>
                        <ul className='uc'>{levi}</ul>
                </div>
                
                
            </div>
            <ul className='ps'>
                <li><div></div></li>
               <li><div></div></li>
               <li><div></div></li>
               <li><div></div></li>
               <li><div></div></li>
               <li><div></div></li>
               <li><div></div></li>
               <li><div></div></li>
               <li><div></div></li>
            </ul>
        </section>
    )
}