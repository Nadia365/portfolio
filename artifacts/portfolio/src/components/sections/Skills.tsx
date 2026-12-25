import { motion } from "framer-motion";
import { Badge } from "../ui/badge";

const skillCategories = [
  {
    title: "Languages & Libraries",
    skills: ["Python", "SQL", "pandas", "numpy", "scikit-learn", "Plotly", "NLP Toolkit"]
  },
  {
    title: "Data Engineering",
    skills: ["Databricks", "Apache Airflow", "Apache Kafka", "MinIO", "Docker", "ETL Pipelines", "PostgreSQL", "FHIR"]
  },
  {
    title: "Cloud & DevOps",
    skills: ["Azure", "Azure ML", "Azure Container Instances", "Git", "Flask", "Linux"]
  },
  {
    title: "Data Visualization",
    skills: ["Plotly", "Matplotlib", "Seaborn", "Power BI", "Dashboards"]
  }
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 md:py-32 bg-muted/30">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-16 flex items-center gap-4">
            <span className="text-primary font-mono text-xl">02.</span>
            Technical Arsenal
          </h2>

          <div className="grid md:grid-cols-2 gap-10">
            {skillCategories.map((category, idx) => (
              <motion.div 
                key={category.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className="space-y-4"
              >
                <h3 className="text-xl font-medium font-mono text-foreground border-b border-border pb-2 inline-block">
                  {category.title}
                </h3>
                <div className="flex flex-wrap gap-2 pt-2">
                  {category.skills.map((skill) => (
                    <Badge 
                      key={skill} 
                      variant="secondary"
                      className="px-3 py-1.5 text-sm bg-background border border-border/50 text-muted-foreground hover:text-primary hover:border-primary/30 transition-colors"
                    >
                      {skill}
                    </Badge>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
