import React from 'react';
import './Skills.css';
import { motion } from 'framer-motion';

export const Skills = () => {
  const techStack = [
    { src: "./assets/images/html.png", alt: "html" },
    { src: "./assets/images/css.png", alt: "css" },
    { src: "./assets/images/js.png", alt: "js" },
    { src: "./assets/images/react.png", alt: "react" },
    { src: "./assets/images/java.png", alt: "java" },
    { src: "./assets/images/sql.png", alt: "sql" },
    { src: "./assets/images/spring-boot.png", alt: "spring boot" },
    { src: "./assets/images/git.png", alt: "git" },
  ];

  return (
    <div>
      <h4 className="text">Skills</h4>
      <div className="skills-container">
        {techStack.map((tech, index) => (
          <motion.div
            className="tech-icon"
            key={index}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{
              duration: 0.4,
              delay: index * 0.2,
              ease: "easeOut"
            }}
          >
            <img src={tech.src} alt={tech.alt} />
          </motion.div>
        ))}
      </div>
    </div>
  );
};
