import React from 'react'
import { useState } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import HomeHeader from '../components/home/HomeHeader'
import Home1Main from '../components/home/Home1Main'
import Home2Text from '../components/home/Home2Text'
import Contact from '../components/home/Contact'
import Home3About from '../components/home/Home3About'
import Home4Skills from '../components/home/Home4Skills'

const Home = () => {

    let [showContent, setShowContent]=useState(false);
  
  useGSAP(function(){
    const tl= gsap.timeline();

    tl.to(".mask-group",{
      scale:10,
      duration:2,
      transformOrigin:"50% 50%",
      ease:"back.inOut"

    }).to(".mask-group",{
      delay:-0.8,
      opacity:0,
      transformOrigin:"50% 50%",
      onUpdate: function(){
        if(this.progress()>=.9){
          document.querySelector(".svg").remove();
          setShowContent(true);
          this.kill();
        }
      },
    }); 
  });

  return (
    <div>
        <div className="svg w-full h-screen overflow-hidden top-0 left-0 z-100 bg-black">
        <svg viewBox='0 0 800 400'>
          <defs>
            <mask id='myMask'>
              <rect width="100%" height="100%" fill="black"/>
              <g className='mask-group'>
                <text
                  x="50%"
                  y="50%"
                  fontSize="100"
                  textAnchor='middle'
                  fill='white'
                  dominantBaseline="middle"
                  fontFamily='Arial Black'>
                  VIKRAM
                </text>
              </g>
            </mask>
          </defs>
          <image
            href='https://coolbackgrounds.imgix.net/72FI1uoNvyy66AU9lmkxD0/29545557828129fd31864cdd486457f4/white-radial-gradient.jpg?w=3840&q=60&auto=format,compress'
            width="100%"
            height="100%"
            mask="url(#myMask)"
          ></image>
        </svg>  
        </div>       

        {showContent &&(
          <div>
            <HomeHeader/>
            <Home1Main/>
            <Home2Text/>
            <Home3About />
            <Home4Skills />
            <Contact />
          </div>
        )
        }
    </div>
  )
}

export default Home