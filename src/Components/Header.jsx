import React, { useState } from 'react'
import { Link } from 'react-router-dom';
import { GiHamburgerMenu } from "react-icons/gi";   
import "./Style/Navbar.scss"

const Header = () => {

    const [showMenu, setShowMenu] = useState(false);
    

  return (
    <header>
       <a href='/' className='logoText'>..news</a>
        <nav className='navbar'>
        
            <ul>
                <li>
                    <Link to="/nyheder">Nyheder</Link>
                </li>
                <li>
                    <Link to="/sportside">Sport</Link>
                </li>
                <li>
                    <Link to="/vejrside">Vejr</Link>
                </li>
                <li>
                    <Link to="/podcastside">Podcast</Link>
                </li>
            </ul>
           
        </nav>

        <div  className='searchbarH'>
            <input type="text" placeholder='Søg på News'/>
        </div> 

        <button onClick={() => setShowMenu(!showMenu)} className='burgermenu'>
            <GiHamburgerMenu />
        </button>

        {/* <div className='burgermenu'>
            <nav className={`navbarburger ${showMenu === true ? "display: block" : "none"}`}>
        
            <ul>
                <li>
                    <Link to="/nyheder">Nyheder</Link>
                </li>
                <li>
                    <Link to="/sportside">Sport</Link>
                </li>
                <li>
                    <Link to="/vejrside">Vejr</Link>
                </li>
                <li>
                    <Link to="/podcastside">Podcast</Link>
                </li>
            </ul>
           
        </nav>
        </div> */}

    </header>
  )
}

export default Header;