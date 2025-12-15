import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import React from 'react'

const HomeBottom = () => {

    useGSAP(function(){
        gsap.to('.bottom-img',{
            rotate:360,
            duration:2,
            repeat:-1,
        })
    })

  return (
    <div className='absolute flex bottom-0 left-0 p-20 items-end justify-between w-full text-white'>
            <div>
                <h2 className='text-lg font-[variant3]'>Full Stack Developer</h2>
                <div className='flex'><i className="ri-map-pin-line text-white"></i><h3 className='text-gray-200 '>INDIA</h3></div>
            </div>
            <div>
                <img className='bottom-img h-20' src="./react.png" alt="" />
                <img className='bottom-img h-20' src="./C++.png" alt="" />
            </div>
    </div>
  )
}

export default HomeBottom