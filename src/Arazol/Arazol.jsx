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
        <section className="PartnerSection">
            <div className='p_main'>
                <div className="title_block_blue">
                            <div className='title_block_blue_div'></div>
                            <h3 >Производим аэрозольную продукцию для разных сфер</h3>
                        </div>
                <div className='p_ul'>
                        <ul className='ul_ic'>
                        {pravi}
                         </ul>
                        <ul className='ul_ic'>{levi}</ul>
                </div>
                
                
            </div>
            <ul className='pics'>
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