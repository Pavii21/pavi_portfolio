import React from 'react'
import './ContactInfoCard.css'

export const ContactInfoCard = ({ iconUrl, text, link }) => {
  return (
    <a 
      href={link} 
      target="_blank"  
      rel="noopener noreferrer" 
      className="contact-details-card"
    >
        <div className="icon">
            <img src={iconUrl} alt={text} className="icon-img" />
        </div>
        <p className="name">{text}</p>
    </a>
  )
}
