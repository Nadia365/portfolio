import { motion } from "framer-motion";

const experiences = [
  {
    role: "Data Engineering / Analytics",
    period: "Current Focus",
    description: "Building robust data pipelines, orchestrating workflows, and performing advanced analytics on complex datasets.",
    highlights: [
      "Developing automated ETL pipelines using Python and Apache Airflow.",
      "Implementing event-driven architectures with Apache Kafka.",
      "Deploying machine learning models to cloud environments (Azure).",
      "Analyzing and visualizing healthcare data (FHIR, biosignals)."
    ]
  },
  {
    role: "Implementation Analyst",
    period: "Transitional Role",
    description: "Applied data skills within a business context, bridging the gap between technical implementation and business requirements.",
    highlights: [
      "Translated complex requirements into actionable data solutions.",
      "Collaborated across teams to ensure successful system deployments.",
      "Identified opportunities for process optimization through data analysis."
    ]
  },
  {
    role: "Neurotech Research Master",
    period: "Academic Background",
    description: "Conducted advanced research in neurotechnology, laying the foundation for analytical thinking and scientific rigor.",
    highlights: [
      "Processed and analyzed complex biological datasets.",
      "Applied statistical methods to derive meaningful insights.",
      "Developed a strong foundation in research methodologies."
    ]
  }
];

export default function Experience() {
  return (
    <section id="experience" className="py-24 md:py-32">
      <div className="max-w-4xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-16 flex items-center gap-4">
            <span className="text-primary font-mono text-xl">03.</span>
            Experience
          </h2>

          <div className="relative border-l border-border/50 ml-4 md:ml-8 space-y-12 pb-8">
            {experiences.map((exp, idx) => (
              <motion.div 
                key={exp.role}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="relative pl-8 md:pl-12"
              >
                {/* Timeline dot */}
                <div className="absolute w-3 h-3 bg-primary rounded-full -left-[6.5px] top-2 ring-4 ring-background" />
                
                <div className="flex flex-col md:flex-row md:items-center justify-between mb-2 gap-2">
                  <h3 className="text-xl font-bold text-foreground">{exp.role}</h3>
                  <span className="text-sm font-mono text-primary bg-primary/10 px-3 py-1 rounded-full w-fit">
                    {exp.period}
                  </span>
                </div>
                
                <p className="text-muted-foreground mb-4 leading-relaxed">
                  {exp.description}
                </p>
                
                <ul className="space-y-2">
                  {exp.highlights.map((highlight, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-foreground/80">
                      <span className="text-primary mt-1">▹</span>
                      <span className="leading-relaxed">{highlight}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
