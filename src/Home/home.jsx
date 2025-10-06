import React, {useState} from 'react'
import logo from '../assets/logo.svg'
import desktopImg from '../assets/image-web-3-desktop.jpg'
import mobileImg from '../assets/image-web-3-mobile.jpg'
import retroImg from '../assets/image-retro-pcs.jpg'
import laptopImg from '../assets/image-top-laptops.jpg'
import gamingImg from '../assets/image-gaming-growth.jpg'
import './home.css'
import { GiHamburgerMenu } from "react-icons/gi"
import { IoMdClose } from "react-icons/io"

function Home() {

    const [isOpen, setIsOpen] = useState(false)



    const toggleMenu = () => {
        if(isOpen){
          
        }
        setIsOpen(!isOpen)
    }

  return (
    <div className='container-div'>
       <nav className='container-nav'>
            <img src={logo} width={40} height={30}/>
            <ul className={`nav ${isOpen ? "open" : ""}`}>
                <li>Home</li>
                <li>New</li>
                <li>Popular</li>
                <li>Trending</li>
                <li>Categories</li>
            </ul>
            {!isOpen && (
              <div><GiHamburgerMenu className='hamburger' onClick={toggleMenu} size={54}/></div>
            )}
            {isOpen && (
              <div><IoMdClose className='close-menu' onClick={toggleMenu} size={44}/></div>
            )}

       </nav>
       <header className="header">
        <div className="container-header">
            <div>
                <img src={desktopImg} className='desktop' alt="" />
                <img src={mobileImg} className='mobile' alt="" />
                <div className="hero">
                    <h1 className='h1'>The Bright Future of Web 3.0?</h1>
                    <div className="paragraph">
                        <p>We dive into the next evolution of web that claims to put the power of the platform back into the hands of the people. But is it really fulfilling its promise?</p>
                        <button>Read more</button>
                    </div>
                </div>
            </div>
            <div className="right-header">
                <h1 style={{color:'#e9ab53ff'}}>New</h1>
                <div className="right">
                    <h2>Hydrogen VS Electric Cars</h2>
                    <p>Will hydrogen-feled cars ever catch up to EVs</p>
                </div> <hr />
                <div className="right">
                    <h2>The downsides of AI Artistry</h2>
                    <p>What are the possible adverse effects of on-demand AI image generation?</p>
                </div> <hr  />
                <div className="right">
                    <h2>Is VC funding Drying Up?</h2>
                    <p>Private funding by VC firms is down 505 YOY. We take a look at what that means</p>
                </div> 
            </div>
        </div>
       </header>
       <section>
            <div className="container-section">
                <div className="box">
                    <img src={retroImg} alt="" />
                    <div className="writeup">
                        <h1 style={{color: '#c5c6ce'}}>01</h1>
                        <h3>Reviving Retro PCs</h3>
                        <p>What happens when old PCs are given modern upgraders?</p>
                    </div>
                </div>
                <div className="box">
                    <img src={laptopImg} alt="" />
                    <div className="writeup">
                        <h1 style={{color: '#c5c6ce'}} >02</h1>
                        <h3>Top 10 laptops of 2025</h3>
                        <p>Our various needs for varioed needs and budgets.</p>
                    </div>
                </div>
                <div className="box">
                    <img src={gamingImg} alt="" />
                    <div className="writeup">
                        <h1 className='num'style={{color: '#c5c6ce'}}>03</h1>
                        <h3>The growth of Gaming</h3>
                        <p>How the pandemic has sparked fresh opportunities.</p>
                    </div>
                </div>
            </div>
       </section>
    </div>
  )
}

export default Home
