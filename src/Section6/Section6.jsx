import './Section6.css'
import levo from '../assets/Group 44.png'
import pravo from '../assets/Group 43.png'
import { Link } from 'react-router-dom'

export default function Section6(){
    return(
        <section className="blog_section">
            <h2 className="title_blog">Блог экспертов в области производства</h2>
            <div className='cards'>
                <div className='blog_card'>
                    <h5>
                    Современная методология разработки одухотворила всех причастных
                    </h5>
                    <p>Действия представителей оппозиции, превозмогая сложившуюся непростую экономическую ситуацию, в равной степени предоставлены...</p>
                </div>
                <div className='blog_card1'>
                    <h5>
                    Сложно сказать, почему жизнь прекрасна
                    </h5>
                    <p>Сложно сказать, почему элементы политического процесса функционально разнесены на независимые элементы. Безусловно, высокотехнологичная...</p>
                </div>
            </div>
            <div>
                <div>
                    <div></div>    
                    <Link to = {'blog'} href="">Весь блог</Link>
                </div>
                <div>
                    <img src={levo} alt="" />
                    <img src={pravo} alt="" />
                </div>
            </div>
        </section>
    )
}