import React from 'react'
import './ProjectCard.css'

export const ProjectCard = ({details}) => {
  return (
    <div className='project-card'>
        
        <h5>{details.title}</h5>
        <div className='image-tech'>
        <img 
           src={details.pic}
           alt={details.title}
           className='cover-pic' 
        />

        <div className='right-section'>
          <div className='tech-stack-container'>
            {details.techStack.map((tech) => (
              <span className='tech-tag' key={tech}>
                {tech}
              </span>
            ))}
          </div>
          <span>
          <a 
            href={details.github} 
            target="_blank" 
            rel="noopener noreferrer" 
            className='view-link'
          >
            View
          </a>
          </span>
          
        </div>
      </div>


        <p className='desc'>{details.description}</p>

    </div>
  )
}
