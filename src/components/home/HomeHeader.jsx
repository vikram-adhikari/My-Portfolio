import React from 'react'
import { useNavigate } from 'react-router-dom'

const HomeHeader = () => {

 const navigate= useNavigate();

  return (
    <div>
            <div className='fixed flex justify-end items-center z-40 w-full mt-10 pr-10 h-fit'>
                    <button className='font-bold border-2 text-lg text-white px-4 py-1 rounded-full drop-shadow-lg bg-black shadow-black hover:bg-yellow-500
                    transition-transform duration-300 hover:scale-125 hover:border-gray-500' 
                    onClick={()=>navigate('/projects')}>Projects</button>
                    <i className="ri-more-2-fill text-white text-3xl ml-3 z-10"></i>
                
                    <button className='font-bold border-2 text-lg text-white px-4 py-1 rounded-full drop-shadow-lg bg-black shadow-black hover:bg-orange-700
                    transition-transform duration-300 hover:scale-125 hover:border-gray-500' onClick={()=>window.open('https://www.linkedin.com/in/vikram-adhikari-253b36227/', '_blank')}>Hire Me</button>
                    <i className="ri-more-2-fill text-white text-3xl ml-3 z-10"></i>
            </div>
        </div>
  )
}

export default HomeHeader