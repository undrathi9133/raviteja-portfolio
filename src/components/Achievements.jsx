
import { motion } from "framer-motion";
import { Trophy, Award, GraduationCap } from "lucide-react";

const achievements = [
  {
    icon: Trophy,
    title: "National-Level Kabaddi Player",
    description:
      "Represented at the national level in Kabaddi, developing discipline, teamwork, leadership and determination."
  },
  {
    icon: Award,
    title: "Research Internship",
    description:
      "Completed an AI and deep learning research internship at Leaptek Pvt. Ltd."
  },
  {
    icon: GraduationCap,
    title: "Professional Technical Training",
    description:
      "Completed training and hands-on practice in database technologies, operating systems and enterprise infrastructure at Cognizant."
  }
];

export default function Achievements() {
  return (
    <section id="achievements" className="portfolio-section">

      <div className="section-heading">
        <span className="section-tag">07 / MILESTONES</span>
        <h2>My <span>Achievements</span></h2>
        <p>Beyond technology and academics</p>
      </div>

      <div className="cards-grid">

        {achievements.map((item, index) => {
          const Icon = item.icon;

          return (
            <motion.article
              key={item.title}
              className="glass-card achievement-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
            >

              <div className="card-icon">
                <Icon size={38} />
              </div>

              <h3>{item.title}</h3>
              <p>{item.description}</p>

            </motion.article>
          );
        })}

      </div>
    </section>
  );
}
