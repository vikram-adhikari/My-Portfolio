import React from 'react'
import ProjectsMain from '../components/projects/ProjectsMain'
import ProjectsHeader from '../components/projects/ProjectsHeader'
import Contact from '../components/home/Contact'

const Projects = () => {
  return (
    <div className='h-full w-full'>
      <ProjectsHeader/>
      <ProjectsMain/>
      <Contact/>
    </div>
  )
}

export default Projects