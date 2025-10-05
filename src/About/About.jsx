import styles from './About.module.css'
import img_1 from '../assets/Group57.png'
import { nachalo,podzkazka } from '../aboutsection1'


export default function About() {
  return (
  <>
  <section className='vse'>
    <h1>O компании</h1>
    <section className={styles.pr_section}>
            <img src={img_1} alt="" />
            <div className={styles.pr_div}>
                <div className="title_block_blue">
                            <div className='title_block_blue_div'></div>
                            <h3 >{nachalo.title}</h3>
                        </div>
                <p>{nachalo.text1}</p>
            </div>
        </section>
    </section>
    
  </>
  )
}