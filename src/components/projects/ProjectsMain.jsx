import React from 'react';
import gsap from "gsap";
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from "gsap/ScrollTrigger";

const projectsData = [
  {
  "title": "Reel and Food",
  "description": "A full-stack MERN application featuring a responsive short-video 'reels' interface with vertical scroll-snap, secure authentication, and dynamic content feeds.",
  "technologies": [
    "MongoDB",
    "Express.js",
    "React",
    "Node.js",
    "Axios"
  ],
  "responsibilities": [
    "Built a responsive short-video experience with vertical scroll-snap and autoplay video tiles",
    "Implemented secure login/register authorization with a shared UI and system-aware light/dark mode support",
    "Integrated backend data via Axios to render video feeds and partner information with a focus on UI performance"
  ],
  "screenshot": "https://ik.imagekit.io/vikram001/top-view-salad-with-clipboard-yellow-background.jpg",
  "github": "https://github.com/vikram-adhikari/FoodAndReel"
},
  {
    title: "Drowsiness Detection System",
    description: "A real-time system that detects drowsiness by monitoring eye closure using computer vision.",
    technologies: ["Python", "OpenCV", "NumPy", "SciPy"],
    responsibilities: [
      "Built real-time facial feature detection using OpenCV",
      "Developed alert mechanism when drowsiness detected",
      "Optimized performance for latency reduction"
    ],
    screenshot: "https://kajabi-storefronts-production.kajabi-cdn.com/kajabi-storefronts-production/file-uploads/blogs/22606/images/df43de2-1275-7872-ce38-fd1be6e33_ezgif.com-resize_5_.gif",
    github: "https://github.com/vikram-adhikari/drowsiness-detection"
  },
  {
    title: "Netflix Dataset Analysis",
    description: "Detailed data manipulation and visualisation on Netflix user behavior.",
    technologies: ["Python", "NumPy", "Pandas", "Matplotlib"],
    responsibilities: [
      "Data manipulation and cleaning",
      "Implemented visualization charts to reveal viewing patterns",
      "Built recommendation logic based on analyzed data"
    ],
    screenshot: "./Netflix.png",
    github: "https://github.com/vikram-adhikari/netflix-analysis"
  },
  {
    title: "GTA 6 Website",
    description: "Interactive website for GTA 6 game status and shopping section with smooth animations.",
    technologies: ["React.js", "JavaScript", "GSAP", "Tailwind CSS"],
    responsibilities: [
      "Designed animated UI using GSAP for an engaging user experience",
      "Implemented real-time game status updates",
      "Integrated shopping section with product listings"
    ],
    screenshot: "https://ik.imagekit.io/vikram001/GTA6.png?updatedAt=1765712736589",
    github: "https://github.com/vikram-adhikari/GTA-VI"
  },
  {
    title: "Portfolio Web-Project",
    description: "Personal portfolio website showcasing resume, contact, and projects.",
    technologies: ["React.js", "JavaScript", "GSAP", "Tailwind CSS"],
    responsibilities: [
      "Designed responsive and interactive UI",
      "Implemented page transitions with GSAP animations",
      "Integrated contact form and resume download feature"
    ],
    screenshot: "./Portfolio.jpg",
    github: "https://github.com/vikram-adhikari/Portfolio"
  },
];

const ProjectsMain = () => {

    gsap.registerPlugin(ScrollTrigger)
   
    useGSAP(function(){
        gsap.from("#ProjectsH1",{
            transform: `rotateX(-90deg)`,
            rotate:"50deg",
            stagger:1,
            scrollTrigger:{
                trigger:"#ProjectsH1",
                // markers:true,
                start:"top 70%",
                end:"top 5%",
                scrub:2
            }
        })
    })
    
  return (
    <section className="max-w-7xl mx-auto p-6 text-white">
      <h1 id='ProjectsH1' className="text-[20vh] mb-12 text-center text-white uppercase font-[variant5]">Projects</h1>
      <div className="grid gap-12">
        {projectsData.map((project, index) => (
          <div 
            key={index} 
            className="rounded-[40px] shadow-2xl shadow-gray-700 p-6 flex flex-col border-8 border-solid border-white
            transition-transform duration-300 hover:scale-105 hover:border-yellow-500 hover:shadow-yellow-200"
          >
            {project.screenshot && (
              <img 
                src={project.screenshot} 
                alt={`${project.title} screenshot`} 
                className="rounded-lg mb-4 object-cover max-h-60 w-full"
              />
            )}
            <h2 className="text-3xl font-bold text-gray-400 underline mb-2">{project.title}</h2>
            <p className="mb-3 text-gray-100">{project.description}</p>
            
            <div>
              <h3 className="font-semibold">Technologies Used:</h3>
              <ul className="list-disc list-inside mb-3">
                {project.technologies.map((tech, i) => (
                  <li key={i}>{tech}</li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-semibold">Responsibilities:</h3>
              <ul className="list-disc list-inside mb-3">
                {project.responsibilities.map((task, i) => (
                  <li key={i}>{task}</li>
                ))}
              </ul>
            </div>

            <div className="mt-auto flex space-x-4">
              <a 
                href={project.github} 
                target="_blank" 
                rel="noopener noreferrer"
                className="px-4 py-2 bg-gray-800 text-white rounded hover:bg-gray-900 transition"
              >
                GitHub Repo
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ProjectsMain;
