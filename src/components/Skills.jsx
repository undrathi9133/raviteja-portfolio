
import { motion } from "framer-motion";
import {
  Code2, Database, Brain,
  Server, Globe, Cloud
} from "lucide-react";

const skillGroups = [
  {
    title: "Programming Languages",
    icon: Code2,
    skills: ["Python", "Java", "C", "JavaScript"]
  },
  {
    title: "Database Technologies",
    icon: Database,
    skills: [
      "Oracle", "SQL Server", "PostgreSQL",
      "MySQL", "SQLite", "MongoDB (Learning)"
    ]
  },
  {
    title: "Artificial Intelligence & ML",
    icon: Brain,
    skills: [
      "Machine Learning", "Deep Learning",
      "OpenCV", "NumPy", "Scikit-learn",
      "LLMs", "RAG", "FAISS"
    ]
  },
  {
    title: "IT Infrastructure",
    icon: Server,
    skills: [
      "Windows Server", "Linux",
      "Active Directory", "DNS", "DHCP",
      "GPO", "Hyper-V"
    ]
  },
  {
    title: "Web Development",
    icon: Globe,
    skills: [
      "HTML", "CSS", "React.js", "Vite",
      "Bootstrap", "FastAPI", "Streamlit"
    ]
  },
  {
    title: "Cloud & Developer Tools",
    icon: Cloud,
    skills: [
      "Microsoft Azure", "Docker", "Git",
      "GitHub", "VS Code", "WSL", "SSMS"
    ]
  }
];

export default function Skills() {
  return (
    <section id="skills" className="portfolio-section">

      <div className="section-heading">
        <span className="section-tag">04 / TECHNICAL EXPERTISE</span>
        <h2>Technical <span>Skills</span></h2>
        <p>Technologies I have learned and worked with</p>
      </div>

      <div className="cards-grid">

        {skillGroups.map((group, index) => {
          const Icon = group.icon;

          return (
            <motion.article
              key={group.title}
              className="glass-card skill-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >

              <div className="card-icon">
                <Icon size={30} />
              </div>

              <h3>{group.title}</h3>

              <div className="tech-tags">
                {group.skills.map(skill => (
                  <span key={skill}>{skill}</span>
                ))}
              </div>

            </motion.article>
          );
        })}

      </div>
    </section>
  );
}
