import React, { useRef } from 'react'
import './Projects.css'
import { ProjectCard } from './ProjectsCards/ProjectCard'
import {PROJECTS_DETAILS} from '../../utils/data'
import Slider from "react-slick"

export const Projects = () => {
  const sliderRef =useRef();

  const settings = {
    dots: false,
    infinite:true,
    speed:500,
    slidesToShow:2,
    slidesToScroll:1,
    arrows: false,
    responsive: [
      {
        breakpoint: 769,
        settings:{
          slidesToShow:1,
          slidesToScroll:1,
        },
      },
    ],
  };

  const slideRight= () => {
    sliderRef.current.slickNext();
  };

  const slideLeft =()=>{
    sliderRef.current.slickPrev();
  };


  return (
    <section className='projects-container'>
      <h1 className='title'>Projects</h1>

      <div className='projects-content'>

        <div className='arrow-right' onClick={slideRight}>
          <span class='material-symbols-outlined'>chevron_right</span>
        </div>

        <div className='arrow-left' onClick={slideLeft}>
          <span class="material-symbols-outlined">chevron_left</span>
        </div>
        <Slider ref={sliderRef} {...settings}>

        {PROJECTS_DETAILS.map((item) => (
          <ProjectCard key={item.title} details={item}/>
        ))}
        </Slider>
      </div>
    </section>
  )
}
