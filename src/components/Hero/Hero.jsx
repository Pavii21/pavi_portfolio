import React from 'react'
import './Hero.css'
export const Hero = () => {
  return (
    <section className='hero-container'>
        <div className="hero-content">
            <br></br>
            <h2>I am Pavithra ,</h2>
            <h2>Software Developer</h2>
            <p>
                Passionate Engineer | Transforming Ideas into Seamless and Visually Stunning Web Solutions
            </p>

            <a className='resume-btn'
            href="/resume.pdf" download="Pavithra_P.pdf"
          > Download Resume</a>
        </div>

        <div className="hero-img">
            <div>
                
                <img src="./assets/images/pavi.jpg" alt="girl" className='girl'/>
            </div>

            {/* <div>
                <div className="tech-icon">
                    <img src="./assets/images/html.png" alt="html"/>
                </div>
                <div className="tech-icon">
                    <img src="./assets/images/css.png" alt="css"/>
                </div>
                <div className="tech-icon">
                    <img src="./assets/images/js.png" alt="js" className='js'/>
                </div>
                <div className="tech-icon">
                    <img src="./assets/images/react.png" alt="react" className='react-logo'/>
                </div>
            </div> */}


        </div>
    </section>
  )
}
