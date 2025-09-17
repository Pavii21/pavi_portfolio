import React, { useRef } from "react";
import emailjs from "emailjs-com";
import '../../ContactMe/ContactForm/ContactForm.css'
export const ContactForm = () => {
  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        "service_p281uos",   
        "template_6eeats8",  
        form.current,
        "Z4pNHC252MgEhPzP2"       
      )
      .then(
        (result) => {
          alert("Message sent successfully!");
        },
        (error) => {
          alert("Failed to send message. " + error.text);
        }
      );
  };

  return (
    <div className="contact-form-content">
      <form ref={form} onSubmit={sendEmail}>
        <div className="name-container">
          <input type="text" name="firstname" placeholder="First Name" />
          <input type="text" name="lastname" placeholder="Last Name" />
        </div>
        <input type="email" name="email" placeholder="Email" />
        <textarea name="message" placeholder="Message" rows={3} />
        <button type="submit">SEND</button>
      </form>
    </div>
  );
};
