import React from 'react'
import "../Components/Style/Footer.scss"
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <>
    <div className='upper-Footer'>
      <div className='upper-Footer-Sections'>
      <section>
        <h2>Nyheder</h2>
        <Link to="/">Seneste Nyt</Link>
        <Link to="/">Internationalt</Link> 
        <Link to="/sportside">Sport</Link> 
        <Link to="/vejrside">Vejret</Link>         
      </section>
      <section>
        <h2>Lorem ipsum dolor</h2>
        <Link to="/">amet consectetur adipisicing elit. Odio debitis animi, adipisci, mollitia nesciunt magni, aperiam placeat corporis quidem ratione ducimus assumenda?</Link>       
      </section>
      <section>
        <h2>Lorem ipsum dolor</h2>
        <Link to="/">amet consectetur adipisicing elit. Odio debitis animi, adipisci, mollitia nesciunt magni, aperiam placeat corporis quidem ratione ducimus assumenda?</Link>       
      </section>
      <section>
        <h2>Om News</h2>
        <Link to="/">Nyt Fra NEWS</Link>
        <Link to="/">Job i NEWS</Link> 
        <Link to="/sportside">Presse</Link> 
        <Link to="/vejrside">Vilkår på NEWS</Link>  
        <Link to="/vejrside">Etik og Rettelser</Link> 
        <Link to="/vejrside">Privatpolitik</Link>        
      </section>

    </div>


  </div>

    <div className='lower-Footer'>
      <p>Lorem ipsum dolor sit, amet consectetur adipisicing | TLF: 12 34 56 78</p>
    </div>
    </>
    
  )
}

export default Footer;