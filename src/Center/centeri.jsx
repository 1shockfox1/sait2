import style from './Centeri.module.css'
import {center} from '../center.js'
import arrow_left from '../assets/Group 44.png'
import arrow_right from '../assets/Group 43.png'


export default function Center(){
    const images = center.images.map((index)=>
        <li> <img src={index}></img></li>
   )
    return(
        <section className={style.center_text}>
            <div className="title_block_blue">
                <div className='title_block_blue_div'></div>
                <h3 >{center.title}</h3>
            </div>
            <div className={style.center_text}>
                <p>{center.text1}</p>
                <p>{center.text2}</p>
            </div>
            <ul className={style.center_images}>{images}</ul>
            <div className={style.nav_b}>
                <button className='b_left'><img src={arrow_left} alt="" /></button>
                <button className='b_right'><img src={arrow_right} alt="" /></button>
            </div>
        </section>
    )
}