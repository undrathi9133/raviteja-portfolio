
import { motion } from "framer-motion";
import { BookOpen, Brain, Activity } from "lucide-react";

const research = [
  {
    title: "Hallucination Detection in Large Language Models",
    icon: Brain,
    description:
      "Exploring retrieval-augmented generation, semantic similarity and verification techniques to improve the reliability of LLM-generated responses.",
    status: "Research Project"
  },
  {
    title: "Face Recognition Based Attendance System",
    icon: BookOpen,
    description:
      "Studying automated attendance systems using Haar Cascade face detection and Local Binary Patterns Histograms for face recognition.",
    status: "Academic Project"
  },
  {
    title: "Multi-Class Stress Detection Through Heart Rate Variability",
    icon: Activity,
    description:
      "Exploring deep neural network approaches for identifying different stress levels through heart rate variability.",
    status: "Internship Research"
  }
];

export default function Research() {
  return (
    <section id="research" className="portfolio-section">

      <div className="section-heading">
        <span className="section-tag">06 / RESEARCH & INNOVATION</span>
        <h2>Research <span>Interests</span></h2>
        <p>Exploring intelligent systems and emerging technologies</p>
      </div>

      <div className="cards-grid">

        {research.map((item, index) => {
          const Icon = item.icon;

          return (
            <motion.article
              className="glass-card research-card"
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
            >

              <div className="card-icon">
                <Icon size={32} />
              </div>

              <span className="project-category">
                {item.status}
              </span>

              <h3>{item.title}</h3>
              <p>{item.description}</p>

            </motion.article>
          );
        })}

      </div>
    </section>
  );
}
