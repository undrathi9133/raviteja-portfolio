
import { motion } from "framer-motion";
import {
  User, MapPin, Briefcase, GraduationCap,
  Target, Brain, Trophy
} from "lucide-react";

export default function About() {
  return (
    <section id="about" className="portfolio-section">

      <div className="section-heading">
        <span className="section-tag">01 / WHO I AM</span>
        <h2>About <span>Me</span></h2>
        <p>My background, passion and professional journey</p>
      </div>

      <motion.div
        className="about-grid"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >

        <div className="glass-card about-profile">
          <img
            src="/images/profile.png"
            alt="Undrathi Raviteja"
            className="about-photo"
          />

          <h3>Undrathi Raviteja</h3>
          <p className="accent-text">IT Professional</p>

          <div className="personal-info">
            <p><User size={19} /> AI & ML Developer</p>
            <p><MapPin size={19} /> Hyderabad, India</p>
            <p><Briefcase size={19} /> Cognizant</p>
            <p><GraduationCap size={19} /> B.Tech CSE (AI & ML)</p>
          </div>
        </div>

        <div className="glass-card about-content">

          <h3>My Journey</h3>

          <p>
            I am Undrathi Raviteja, a technology professional
            from Hyderabad, currently working as an Engineer
            Trainee at Cognizant Technology Solutions in the
            Infrastructure Services domain.
          </p>

          <p>
            I completed my Bachelor of Technology in Computer
            Science and Engineering with a specialization in
            Artificial Intelligence and Machine Learning from
            Keshav Memorial Engineering College.
          </p>

          <p>
            My technical interests include artificial intelligence,
            machine learning, database administration, cloud
            computing and full-stack web development.
            I enjoy developing intelligent applications that
            address real-world challenges.
          </p>

          <p>
            As a national-level Kabaddi player, I have developed
            discipline, teamwork, determination and leadership,
            which I bring to my professional journey.
          </p>

          <div className="about-values">

            <div>
              <Brain />
              <span>Innovation</span>
            </div>

            <div>
              <Target />
              <span>Continuous Learning</span>
            </div>

            <div>
              <Trophy />
              <span>Discipline</span>
            </div>

          </div>
        </div>

      </motion.div>
    </section>
  );
}
