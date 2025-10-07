import { useState } from 'react'
import './App.scss'
import Header from './Header/Header.jsx'
import Main_PAGE from './main_PAGE/main_page'
import About from './About/About.jsx'
import {Routes,Route,Link} from 'react-router-dom'
import Icons from './Icons/Icons.jsx'
import Nashe from './Nashe/Nashe.jsx'
import { proizvodsto, proizvodsto1 } from './Proizvodsnvo.js'
import Myshik from './otnoshenia/otnosh.jsx'
import { myzh, myzh2, myzh3 } from './myshik.js'
import Center from './Center/centeri.jsx'
import Footer from './Footer/Footer.jsx'
import Arazol from './Arazol/Arazol.jsx'
import Section1 from './Section1/Section1.jsx'
import Section7 from './Section7/Section7.jsx'
import  Contractproduct from "./Contractproduct/Contractproduct.jsx"
import Section2 from './Section2/Section2.jsx'
import Section3 from './Section3/Section3.jsx'
import Seo from './Seo/Seo.jsx'
import Verh from './Verh/Verh.jsx'
import Myshiki from './Kont/Kont.jsx'
import Nashe1 from './Glaza/Glaza.jsx'
import Spisok from './Spisok/Spisok.jsx'
import Verh1 from './Verh1/Verh1.jsx'
import Myshiki2 from './Ag/Ag.jsx'
import Dis from './Dis/dis.jsx'
import Block from './Blog/blog.jsx'
import Povtor from './Povtor/povtor.jsx'
import Pochti from './Pochtikonetc/pochtikonetc.jsx'
import End from './Konetc/end.jsx'

export default function App() {
  const [count, setCount] = useState(0)

  return (
  <>
 <Header/>
 <Routes>
    <Route path='/' element = {<Main_PAGE/>}/>
    <Route path='about' element = {
      <main>
      <About/>
      <Icons/>
      <Nashe title={proizvodsto.title} text1={proizvodsto.text1} text2={proizvodsto.text2} img={proizvodsto.img} ul={proizvodsto.ul}/>
      <Myshik  title={myzh.title} text1={myzh.text1} text2={myzh.text2} image={myzh.img}></Myshik>
      <Center/>
      <Arazol/>
      <Section7/>
      </main>
      }/>
      <Route path="contract_product" element={
          <main>
            <Section2/>
            <Seo/>
            <Section7/>
          </main>
        }/>
        <Route path='avto' element={
          <main>
              <Verh/>
              <Myshiki title={myzh2.title} text1={myzh2.text1} text2={myzh2.text2} image={myzh2.img}/>
              <Icons/>
              <Nashe1 title={proizvodsto1.title} text1={proizvodsto1.text1} text2={proizvodsto1.text2} img={proizvodsto1.img} ul={proizvodsto1.ul}/>
              <Spisok/>
              <Center/>
              <Section1/>
              <Arazol/>
              <Section7/>
          </main>
        }/>
        <Route path='marki' element =
        {
          <main>
            <Section3/>
            <Section7/>
          </main>
        }/>
        <Route path='agi' element =
        {
          <main>
            <Verh1/>
            <Myshiki2 title={myzh3.title} text1={myzh3.text1} text2={myzh3.text2} image={myzh3.img}/>
            <Icons/>
            <Dis/>
            <Center/>
              <Section1/>
              <Arazol/>
              <Section7/>
          </main>
        }/>
        <Route path='blog' element =
        {
          <main>
            <Block title="Блог"/>
            <Povtor/>
            <Section7/>
          </main>
        }/>
        <Route path='contact' element =
        {
          <main>
            <h1>Контакты</h1>
            <Pochti/>
            <Section7/>
          </main>
        }/>
        <Route path='konetc' element =
        {
          <main>
            <h1>Политика конфиденциальности</h1>
            <End/>
          </main>
        }/>
 </Routes>
 <Footer/>
  </>
  )
}
