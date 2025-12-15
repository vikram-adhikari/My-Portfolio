import gsap from "gsap";
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from "gsap/ScrollTrigger"; 
import React from 'react';

const Home2Text = () => {

    gsap.registerPlugin(ScrollTrigger)
    
    useGSAP(function(){
        gsap.from(".rotateText",{
            transform: `rotateX(-90deg)`,
            opacity:0,
            y:20,
            duration:1,
            stagger:1,
            scrollTrigger:{
                trigger:".rotateText",
                // markers:true,
                start:"top 70%",
                end:"top -100%",
                scrub:2
            }
        })
    })

    return (
        <div id="section2" className='bg-slate-50 text-center h-fit overflow-hidden font-[variant6]'>
            <h3 className='text-gray-600 text-2xl font-sans pb-10'>@vikram adhikari</h3>
            <div className='rotateText text-[26vw] font-bold leading-[40vh] text-black'>
                <h1 className="text-[40vh]">IMPACTFUL</h1>
            </div>
            <div className='rotateText text-[26vw] font-bold leading-[40vh] text-black'>
                <h1 className="text-[40vh]">DESIGN</h1>
            </div>
            <div className='rotateText text-[26vw] font-bold leading-[40vh] text-black'>
                <h1 className="text-[40vh]">IS THE</h1>
            </div>
            <div className='rotateText text-[26vw] font-bold leading-[40vh] text-black'>
                <h1 className="text-[40vh]">DESIGN</h1>
            </div>
             <div className='rotateText text-[26vw] font-bold leading-[40vh] text-black'>
                <h1 className="text-[40vh]">THAT</h1>
            </div>
            <div className='rotateText text-[26vw] font-bold leading-[40vh] text-black'>
                <h1 className="text-[40vh]">WORKS</h1>
            </div>
            <div>
                
            </div>

        </div>
    );
}

export default Home2Text;
