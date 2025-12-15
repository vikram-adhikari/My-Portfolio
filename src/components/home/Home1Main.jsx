import React, { useRef, useState }from 'react'
import TiltText from './TiltText';
import gsap from 'gsap';
import HomeBottom from './HomeBottom';
import { useGSAP } from '@gsap/react';

const Home1Main = () => {

    const tiltRef= useRef(null)
    const [xVal, setXVal]= useState(0);
    const [yVal, setYVal]= useState(0);
    const mouseMoving= function(dets){
        // console.log(dets.clientX)
        setXVal((dets.clientX - tiltRef.current.getBoundingClientRect().x - tiltRef.current.getBoundingClientRect().width/2)/40);
        setYVal(-(dets.clientY - tiltRef.current.getBoundingClientRect().y - tiltRef.current.getBoundingClientRect().height/2)/10);
        
        // tiltRef.current.style.transform = `rotateX(${yVal}deg) rotateY(${xVal}deg)`
    }
    
    useGSAP(function(){
        gsap.to(tiltRef.current,{
            transform: `rotateX(${yVal}deg) rotateY(${xVal}deg)`,
            duration:1.5,
            ease:'elastic.out'
        })
    },[xVal,yVal])

  return (
        <div id='page1' onMouseMove={function(dets){
                mouseMoving(dets)
            }} className='h-screen p-5 bg-slate-50'>
                <div id='page1-in' className='relative w-full h-full p-10 bg-[url("https://ik.imagekit.io/vikram001/mask.png?updatedAt=1765712736953")] bg-cover rounded-[40px] shadow-2xl shadow-gray-700'>
                    <img className='h-28' src="./logo.png" alt="" />
                    
                    <TiltText tiltProp={tiltRef}/>
                    <HomeBottom/>
                </div>
            </div>
  )
}

export default Home1Main