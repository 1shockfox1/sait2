import style from "./Verh.module.css"
import photo1 from "../assets/avtohi.png"

export default function Verh(){
    return(
        <section >
            <div className={style.avto}>
            <h1>Автомобильная химия</h1>

            <img src= {photo1} alt="" />
            </div>
        </section>
        
    )
}