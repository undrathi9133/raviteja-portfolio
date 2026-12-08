import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";

import {
  ArrowRight,
  Cpu,
  Database,
  Code2,
  Download,
  MapPin,
  Briefcase,
  GraduationCap,
  Trophy,
} from "lucide-react";

const roles = [
  "AI & ML Developer",
  "IT Infrastructure Professional",
  "Database Enthusiast",
  "Full Stack Developer",
  "National-Level Kabaddi Player",
];

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }, 2500);

    return () => clearInterval(timer);
  }, []);

  return (
    <section id="home" className="home-section">

      <div className="hero">

        <motion.div
          className="hero-content"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >

         
        <h1 className="hero-name">
           Undrathi Raviteja
        </h1>





          

          <motion.h2
            key={roleIndex}
            className="role"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            {roles[roleIndex]}
            <span className="typing-cursor">|</span>
          </motion.h2>

          <p className="description">
            Passionate about building intelligent solutions
            through Artificial Intelligence, Machine Learning,
            Database Technologies and IT Infrastructure.
            Currently working as an Engineer Trainee at Cognizant.
          </p>

          <div className="location">
            <MapPin size={19} />
            Hyderabad, Telangana, India
          </div>

          <div className="hero-buttons">

               <Link to="/projects" className="primary-button">
                   Explore My Work
                   <ArrowRight size={20} />
               </Link>







            <a
              href="/resume.pdf"
              download
              className="secondary-button"
            >
              <Download size={20} />
              Download CV
            </a>

          </div>

        </motion.div>

        <motion.div
          className="profile-container"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
        >

          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />

          <div className="profile-ring">
            <div className="profile-image">
              <img
                src="/images/profile3.png"
                alt="Undrathi Raviteja"
              />
            </div>
          </div>

          <div className="floating-icon icon-ai">
            <Cpu size={30} />
          </div>

          <div className="floating-icon icon-db">
            <Database size={30} />
          </div>

          <div className="floating-icon icon-code">
            <Code2 size={30} />
          </div>

        </motion.div>

      </div>

      <motion.div
        className="home-stats"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.7 }}
      >

        <div className="stat-card">
          <Briefcase size={32} />
          <h3>Cognizant</h3>
          <p>Engineer Trainee</p>
        </div>

        <div className="stat-card">
          <GraduationCap size={32} />
          <h3>AI & ML</h3>
          <p>Computer Science Graduate</p>
        </div>

        <div className="stat-card">
          <Trophy size={32} />
          <h3>National Level</h3>
          <p>Kabaddi Player</p>
        </div>

      </motion.div>

    </section>
  );
}
