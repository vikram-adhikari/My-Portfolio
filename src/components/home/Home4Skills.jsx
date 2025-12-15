import React, { useRef, useEffect } from 'react';
import gsap from "gsap";
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// Define SkillCard component inside Skills.jsx
const SkillCard = ({ icon, title, skills }) => {
  const cardRef = useRef(null);

  useEffect(() => {
    gsap.from(cardRef.current, {

    });
  }, []);

  return (
    <div
      ref={cardRef}
      className='h-[70%] w-[20%] text-white m-5 rounded-[40px] p-4 shadow-xl flex flex-col items-center justify-center
      border-8 border-solid border-white
      transition-transform duration-300 hover:scale-110 hover:border-yellow-500 hover:shadow-yellow-200'
      style={{
        boxShadow: "0 4px 24px 0 rgba(174, 113, 255, 0.30)",
        cursor: "pointer"
      }}
    >
      <img 
        src={icon}
        alt={title}
        className='w-14 h-14 mb-3'
      />
      <h2 className='text-3xl font-bold mb-2'>{title}</h2>
      <ul className='text-[1rem] font-medium text-center'>
        {skills.map((skill, idx) => (
          <li key={idx}>{skill}</li>
        ))}
      </ul>
    </div>
  );
};

const Home4Skills = () => {

     gsap.registerPlugin(ScrollTrigger)
   
    useGSAP(function(){
        gsap.from("#skillsH1",{
            // transform: `rotateX(-90deg)`,
            // rotate:"50deg",
            x:-200,
            stagger:1,
            scrollTrigger:{
                trigger:"#skillsH1",
                // markers:true,
                start:"top 60%",
                end:"top 5%",
                scrub:2
            }
        })
    })

  return (
    <div className='w-full h-[200vh] bg-slate-50'>
      <h1 id='skillsH1' className='text-[20vh] font-[variant5] ml-14 mb-25 pt-12'>SKILLS</h1>
      <div className='relative w-full h-screen flex flex-row items-center bg-purple-100'>
        <video className='w-full h-200vh shadow-2xl shadow-gray-700' src="https://video.wixstatic.com/video/f1c650_9e12ba46db6147cc811946ee16fa9fc4/720p/mp4/file.mp4" muted autoPlay loop></video>
        <div className='absolute w-full h-full flex flex-row items-center justify-center font-[variant5]'>
          <SkillCard
            icon="https://img.icons8.com/?size=100&id=asWSSTBrDlTW&format=png&color=000000"
            title="Frontend"
            skills={['JavaScript', 'React JS', 'Redux', 'TypeScript', 'Tailwind CSS']}
          />
          <SkillCard
            icon="https://img.icons8.com/?size=100&id=rkIb35mnRI9H&format=png&color=000000"
            title="Backend"
            skills={['Node.js', 'Express.js', 'Python']}
          />
          <SkillCard
            icon="https://img.icons8.com/?size=100&id=23045&format=png&color=000000"
            title="Databases"
            skills={['MongoDB', 'My SQL', 'Excel']}
          />
          <SkillCard
            icon="https://cdn-icons-png.flaticon.com/512/2599/2599058.png"
            title="Coursework"
            skills={['Data Structures', 'Database Management', 'Operating Systems']}
          />
        </div>
      </div>

      {/* Downloadable resume */}
      <div className='h-[24vh] w-full bg-black mt-28 rounded-[40px] shadow-2xl shadow-gray-700 flex items-center justify-between p-16'>
        <h3 className='text-white text-3xl font-[variant3] pl-20'>Want to download my resume?  Click here →</h3>
        <div class="w-full max-w-sm hover:scale-110 duration-300 pr-12">
          <a href="/VikramResume.pdf" download="VikramAdhikari_Resume.pdf" 
             class="group flex items-center justify-between p-4 border border-gray-200 rounded-xl bg-white shadow-sm hover:shadow-md hover:border-blue-400 transition-all duration-300 cursor-pointer">
            <div class="flex items-center gap-4">
              <div class="h-12 w-12 flex items-center">
                <img src="https://img.icons8.com/?size=100&id=23877&format=png&color=000000" alt="Download" />
              </div>
              <div class="flex flex-col">
              <span class="font-bold text-gray-800 group-hover:text-blue-600 transition-colors">Resume / CV</span>
              <span class="text-xs text-gray-500">PDF </span>
              </div>
            </div>

         </a>
        </div>
      </div>


    </div>
  );
};

export default Home4Skills;
