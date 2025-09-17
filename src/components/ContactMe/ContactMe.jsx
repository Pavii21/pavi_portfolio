import React from 'react'
import './ContactMe.css'
import { ContactInfoCard } from './ContactInfoCard/ContactInfoCard'
import { ContactForm } from './ContactForm/ContactForm'

export const ContactMe = () => {
  return (
    <section className='contact-container'>

        <h1 className='title'>Contact Me</h1>

        <div className='contact-content'>
            <div className='contact-grid'>
                <ContactInfoCard
                    iconUrl={"./assets/images/gmail.png"}
                    text="pavikathir215@gmail.com"
                    link="mailto:pavikathir215@gmail.com"   
                />
                
                <ContactInfoCard
                    iconUrl={"./assets/images/leetcode.png"}
                    text="Pavithra_PeriyaKaruppan"
                    link="https://leetcode.com/Pavithra_PeriyaKaruppan/"
                />
                <ContactInfoCard
                    iconUrl={"./assets/images/linkedin.png"}
                    text="Pavithra P"
                    link="https://www.linkedin.com/in/pavithra-p-9ab248258/" 
                />
                <ContactInfoCard
                    iconUrl={"./assets/images/github.png"}
                    text="Pavii21"
                    link="https://github.com/Pavii21"
                />
            </div>

            <div style={{flex:1}}>
                <ContactForm/>
            </div>
        </div>
    </section>
  )
}
