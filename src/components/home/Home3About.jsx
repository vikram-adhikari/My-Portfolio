import React from 'react'
import { useNavigate } from 'react-router-dom'
  

const Home3About = () => {

  const navigate= useNavigate();

  return (
    <div className='main-div w-full grid grid-cols-1'>
      <div className='video-box sticky top-0 h-screen w-full col-start-1 row-start-1'>
        <video className='h-full w-full object-cover' src="https://video.wixstatic.com/video/f1c650_936b86c45a394426a34069c9781b42ef/720p/mp4/file.mp4" muted autoPlay loop></video>
      </div>
      
      <div className='content-box col-start-1 row-start-1 z-10 text-white p-10'>
        <div className='relative p-15'>
        <h1 className='relative mb-14 text-8xl text-white'>ABOUT</h1>
              <div className='w-[70%] h-fit'>
              <p className='text-2xl pb-10'>
              As a FULLSTACK DEVELOPER with hands-on both frontend and backend projects experience, I work with JavaScript/TypeScript, React, Tailwind, GSAP on the frontend, and Node.js, Express, MySQL, and MongoDB on the backend. I use Git and GitHub regularly and have a solid foundation in data structures and system design from an intensive coding and system design training. <br /> 
              <br />Recently, built a MERN project called “Food From Reel”, which delivers a short-video reels experience with a responsive UI, scroll-snap videos, shared auth UI, and backend integration via Axios and REST APIs. I have also completed the KPMG Data Consulting Virtual Internship and the AWS Academy Machine Learning Foundations program, strengthening my analytical and problem-solving skill</p>           
            </div>
            <hr />
            
      </div>
      <div className='experience-box relative p-15 pt-5'>
        <h1 className='relative mb-14 text-5xl text-white'>EXPERIENCE & TRAININGS</h1>
            <div className='w-[70%] h-fit'>
                <h3 className='font-[variant3] text-2xl'>RITAMBHARA TECHNOLOGIES TRAINING-</h3><br />
              <p className='text-2xl pb-10'>
              Completed an intensive training focused on coding, system design, operating systems, and data structures. The program emphasized problem-solving, hands-on coding, and practical system design concepts to strengthen technical foundations.
            </p>
            </div>
            <hr className='w-[70%] pb-5' />
            <div className='w-[70%] h-fit'>
              <h3 className='font-[variant3] text-2xl'>Data Consulting Internship by Forage –</h3><br />
              <p className='text-2xl pb-10'>
              Data Quality Assessment: Analysed datasets (customer demographics, transactions, new customers) for issues like incompleteness or discrepancies; drafted client email with strategies using Excel filters and functions. <br /><br />
              Data Insights: Performed exploratory analysis on customer behaviour (age, purchases, wealth segments) to target high-value customers; created PowerPoint presentations. <br /><br />
              Data Presentation: Built dashboards in tools like Tableau or Excel to visualize insights on spending habits, and top products.
            </p>
            </div>
            <hr />
      </div>

      <div className='projects-box relative p-10 border-2 rounded-3xl m-5'>
  
        <div className='project-box flex w-full'>
              <div className='h-fit w-1/2'>
              <h1 className='relative text-5xl font-semibold text-white'>PROJECTS</h1>
              <p className='text-2xl pt-5'>
              -Food From Reel (MERN Stack Project)  <br />
              -Drowsiness Detection System (ML Project)  <br />
              -AI Powered Code Reviewer (FullStack Project + AI Agent) <br />
              and many more..... 
            </p>
            </div>
            <div className='w-1/2 flex justify-center items-center flex-col border-l-2'>
              <button className='font-bold border-2 text-lg text-white px-4 py-1 rounded-2xl drop-shadow-lg bg-black shadow-black hover:bg-yellow-500
              transition-transform duration-300 hover:scale-125 hover:border-gray-500' 
              onClick={()=>navigate('/projects')}>
              <img src="https://img.icons8.com/?size=100&id=25391&format=png&color=ffffff" alt="" />View projects</button>
              <h3 className='pt-4'>Click to navigate to projects</h3>
            </div>
          </div>
      </div>
      
      </div>

    </div>
  )
}

export default Home3About