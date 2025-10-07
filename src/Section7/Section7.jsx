import './Section7.css'
import photo1 from '../assets/Frame 48.png'
import photo2 from '../assets/input.png'

export default function Section7(){
    return(
        <section className="offer_section">
            <img className='big_pic' src={photo1} alt="" />
            <div>
                <h4>Хотите сотрудничать?</h4>
                <p>Оставьте заявку, наш менеджер свяжется с Вами в ближайшее время ответит на все интересующие вопросы и поможем даже в самых сложных случаях!</p>
                 <div className='gg'>
                  <input className='name' placeholder='Имя' type='text'  />
                  <input className='iphone' placeholder='+()___-__-__' type='text'  />
                  </div>
                  <button className='knopka'> Отправить заявку </button>
            </div>
        </section>
    )
}