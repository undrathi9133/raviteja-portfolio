
import { motion } from "framer-motion";
import { GraduationCap, School, BookOpen } from "lucide-react";

const education = [
  {
    icon: GraduationCap,
    degree: "Bachelor of Technology",
    specialization: "Computer Science & Engineering (AI & ML)",
    institution: "Keshav Memorial Engineering College",
    score: "7.3 CGPA",
    year: "2021 - 2025"
  },
  {
    icon: BookOpen,
    degree: "Intermediate",
    specialization: "Higher Secondary Education",
    institution: "Government Junior College, Geesugonda, Warangal",
    score: "62%",
    year: ""
  },
  {
    icon: School,
    degree: "Secondary School Certificate",
    specialization: "Secondary Education",
    institution: "Government High School, Langer House",
    score: "7.8 CGPA",
    year: ""
  }
];

export default function Education() {
  return (
    <section id="education" className="portfolio-section">

      <div className="section-heading">
        <span className="section-tag">03 / ACADEMIC JOURNEY</span>
        <h2>My <span>Education</span></h2>
        <p>The foundation of my technical knowledge</p>
      </div>

      <div className="cards-grid">

        {education.map((item, index) => {
          const Icon = item.icon;

          return (
            <motion.article
              className="glass-card education-card"
              key={item.degree}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
            >

              <div className="card-icon">
                <Icon size={32} />
              </div>

              <span className="score">{item.score}</span>

              <h3>{item.degree}</h3>
              <h4>{item.specialization}</h4>
              <p>{item.institution}</p>

              {item.year && (
                <span className="education-year">{item.year}</span>
              )}

            </motion.article>
          );
        })}

      </div>
    </section>
  );
}
