import { useState } from 'react'
import './App.css'
import Header from './Header/Header.jsx'
import Main_PAGE from './main_PAGE/main_page'
import About from './About/About.jsx'
import {Routes,Route,Link} from 'react-router-dom'
import Icons from './Icons/Icons.jsx'
import Nashe from './Nashe/Nashe.jsx'
import { proizvodsto } from './Proizvodsnvo.js'
import Myshik from './otnoshenia/otnosh.jsx'
import { myzh } from './myshik.js'
import Center from './Center/centeri.jsx'
import Footer from './Footer/Footer.jsx'
import Arazol from './Arazol/Arazol.jsx'
import Section7 from './Section7/Section7.jsx'
import  Contractproduct from "./Contractproduct/Contractproduct.jsx"
import Section2 from './Section2/Section2.jsx'
import Seo from './Seo/Seo.jsx'

export default function App() {
  const [count, setCount] = useState(0)

  return (
  <>
 <Header/>
 <Routes>
    <Route path='/' element = {<Main_PAGE/>}/>
    <Route path='about' element = {
      <main>
      <About></About>
      <Icons></Icons>
      <Nashe title={proizvodsto.title} text1={proizvodsto.text1} text2={proizvodsto.text2} img={proizvodsto.img} ul={proizvodsto.ul}></Nashe>
      <Myshik  title={myzh.title} text1={myzh.text1} text2={myzh.text2} image={myzh.img}></Myshik>
      <Center></Center>
      <Arazol></Arazol>
      <Section7></Section7>
      </main>
      }/>
      <Route path="contract_product" element={
          <main>
            <Section2></Section2>
            <Seo></Seo>
            <Section7></Section7>
          </main>
        }/>
 </Routes>
 <Footer/>
  </>
  )
}
