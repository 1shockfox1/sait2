import style from './Nashe.module.css'
import vrach from "../assets/vrach.png"
export default function Nashe({title, text1,text2, ul, img='../assets/vrach.png'}){
    const ul_factory = ul.map((index)=>(
        <li key={index}>
            {index}
        </li>
    ));
    return(
        <section className={style.pr_section}>
                   
                    <div className={style.pr_div}>
                         <div className="title_block_blue">
                            <div className='title_block_blue_div'></div>
                            <h3 >{title}</h3>
                        </div>
                        <p>{text1}</p>
                        <p>
                            {text2}
                        </p>
                        <ul className={style.factory_ul}>{ul_factory}</ul>
                    </div>
                     <img src={vrach} alt="" />
                </section>
    )
}