import styles from './Icons.module.css'
import { podzkazka } from '../aboutsection1'

export default function Icons(){
    const icons_cards = podzkazka.map((index)=>
    <li key={index}>
        <img src={index.img}/>
        <p>{index.text}</p>
    </li>
    )
    return(
        <section className={styles.icon_sec}>
            <ul className={styles.ul_icon}>{icons_cards}</ul>
        </section>
    )
}