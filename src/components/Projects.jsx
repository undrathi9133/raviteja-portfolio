
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ScanFace, Brain, ShieldCheck,
  CloudSun, Code2, Database, Bot, Globe
} from "lucide-react";

const projects = [
  {
    title: "Face Recognition Attendance System",
    category: "AI & ML",
    icon: ScanFace,
    description:
      "Automated attendance management using facial recognition, student registration, model training and attendance reporting.",
    technologies: ["Python", "OpenCV", "LBPH", "Tkinter", "MySQL"]
  },
  {
    title: "Trust-LLM",
    category: "AI & ML",
    icon: Brain,
    description:
      "A research-oriented system for detecting and reducing hallucinations in large language models using retrieval and verification.",
    technologies: ["Python", "FAISS", "RAG", "FLAN-T5"]
  },
  {
    title: "Real-Time Fraud Detection Using Agentic AI",
    category: "AI & ML",
    icon: ShieldCheck,
    description:
      "An intelligent fraud detection system combining machine learning, retrieval-based risk analysis and transaction risk evaluation.",
    technologies: ["FastAPI", "Streamlit", "Random Forest", "SQLite"]
  },
  {
    title: "IoT Weather Monitoring System",
    category: "IoT",
    icon: CloudSun,
    description:
      "Real-time monitoring of temperature and humidity using ESP8266 and cloud-connected sensors.",
    technologies: ["ESP8266", "DHT11", "Arduino IoT Cloud"]
  },
  {
    title: "AI Code Review Bot",
    category: "Web",
    icon: Code2,
    description:
      "A full-stack application for uploading source code and performing automated code analysis.",
    technologies: ["React.js", "FastAPI", "SQLite"]
  },
  {
    title: "SQL Server Log Shipping",
    category: "Database",
    icon: Database,
    description:
      "A database administration lab implementing transaction log backups, automated jobs and secondary database recovery.",
    technologies: ["SQL Server", "SSMS", "SQL Agent"]
  },
  {
    title: "Chinnu - Personal AI Assistant",
    category: "AI & ML",
    icon: Bot,
    description:
      "An offline personal assistant project designed for text-based interactions.",
    technologies: ["Python", "Text Processing"]
  },
  {
    title: "Professional Portfolio Website",
    category: "Web",
    icon: Globe,
    description:
      "A futuristic responsive portfolio showcasing my technical skills, professional experience and personal projects.",
    technologies: ["React", "Vite", "CSS", "Framer Motion"]
  }
];

const categories = ["All", "AI & ML", "Web", "IoT", "Database"];

export default function Projects() {
  const [active, setActive] = useState("All");

  const filteredProjects =
    active === "All"
      ? projects
      : projects.filter(project => project.category === active);

  return (
    <section id="projects" className="portfolio-section">

      <div className="section-heading">
        <span className="section-tag">05 / MY PORTFOLIO</span>
        <h2>Featured <span>Projects</span></h2>
        <p>Turning ideas into intelligent technology solutions</p>
      </div>

      <div className="project-filters">
        {categories.map(category => (
          <button
            key={category}
            className={active === category ? "filter active" : "filter"}
            onClick={() => setActive(category)}
            aria-pressed={active === category}
          >
            {category}
          </button>
        ))}
      </div>

      <motion.div layout className="cards-grid">

        <AnimatePresence>

          {filteredProjects.map(project => {
            const Icon = project.icon;

            return (
              <motion.article
                layout
                key={project.title}
                className="glass-card project-card"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.25 }}
              >

                <div className="project-visual">
                  <Icon size={65} />
                </div>

                <span className="project-category">
                  {project.category}
                </span>

                <h3>{project.title}</h3>

                <p>{project.description}</p>

                <div className="tech-tags">
                  {project.technologies.map(tech => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>

              </motion.article>
            );
          })}

        </AnimatePresence>

      </motion.div>
    </section>
  );
}
