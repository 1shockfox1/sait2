import styles from './Seo.module.css'
import { SEO } from '../SEO';
import {Link} from 'react-router-dom';

export default function Seo(){
    return(
        <section className={styles.section}>
                            
           <h4 >{SEO.title}</h4>
            <p>{SEO.text}</p>
             <div className='link_blue'>
                                <div></div>
                                <Link className='link_blue_text' to="#">Читать больше</Link>
                            </div>
        </section>
    )
}