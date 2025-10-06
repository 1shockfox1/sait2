import style from './Verh1.module.css'
import photo1 from "../assets/avtohi.png"

export default function Verh1(){
    return(
        <section >
            <div className={style.avto}>
            <h1>Автохимия AG-Tech</h1>

            <img src= {photo1} alt="" />
            </div>
        </section>
        
    )
}