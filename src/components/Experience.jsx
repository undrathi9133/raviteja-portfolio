
import { motion } from "framer-motion";
import { Briefcase, CalendarDays, MapPin } from "lucide-react";

const experiences = [
  {
    company: "Cognizant Technology Solutions",
    role: "Engineer Trainee",
    duration: "April 2026 - Present",
    location: "Hyderabad, India",
    domain: "Cognizant Infrastructure Services",
    points: [
      "Training in Windows Server and Linux administration.",
      "Hands-on practice with Oracle, SQL Server and PostgreSQL.",
      "Database backup, recovery and replication concepts.",
      "Active Directory, DNS, DHCP and Group Policy.",
      "Cloud computing and enterprise infrastructure fundamentals."
    ],
    skills: [
      "Oracle", "SQL Server", "PostgreSQL",
      "Windows Server", "Linux", "Azure"
    ]
  },
  {
    company: "Leaptek Pvt. Ltd.",
    role: "Research Intern",
    duration: "May 2024 - June 2024",
    location: "",
    domain: "Artificial Intelligence & Deep Learning",
    points: [
      "Worked on Multi-Class Stress Detection through Heart Rate Variability.",
      "Explored deep neural network approaches for stress classification.",
      "Developed an understanding of machine learning research methodologies."
    ],
    skills: [
      "Python", "Deep Learning",
      "Machine Learning", "Research"
    ]
  }
];

export default function Experience() {
  return (
    <section id="experience" className="portfolio-section">

      <div className="section-heading">
        <span className="section-tag">02 / CAREER JOURNEY</span>
        <h2>Professional <span>Experience</span></h2>
        <p>My journey in the technology industry</p>
      </div>

      <div className="timeline">

        {experiences.map((item, index) => (
          <motion.div
            key={item.company}
            className="timeline-item"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.15 }}
          >

            <div className="timeline-icon">
              <Briefcase size={24} />
            </div>

            <div className="glass-card timeline-content">

              <div className="timeline-date">
                <CalendarDays size={17} />
                {item.duration}
              </div>

              <h3>{item.role}</h3>
              <h4>{item.company}</h4>

              {item.location && (
                <p className="location">
                  <MapPin size={17} />
                  {item.location}
                </p>
              )}

              <p className="accent-text">{item.domain}</p>

              <ul className="experience-points">
                {item.points.map(point => (
                  <li key={point}>{point}</li>
                ))}
              </ul>

              <div className="tech-tags">
                {item.skills.map(skill => (
                  <span key={skill}>{skill}</span>
                ))}
              </div>

            </div>
          </motion.div>
        ))}

      </div>
    </section>
  );
}
