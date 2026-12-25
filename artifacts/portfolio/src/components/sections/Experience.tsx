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
    role: "Data Analyst · ADP",
    period: "Transitional Role",
    description: "Applied data skills within a business context, bridging the gap between technical implementation and business requirements.",
    highlights: [
      "Translated complex requirements into actionable data solutions.",
      "Collaborated across teams to ensure successful system deployments.",
      "Identified opportunities for process optimization through data analysis."
    ]
  },
  {
    role: "Neurotech Research · Shanghai University",
    period: "Master's Research",
    description: "Studied how brain activity changes in people with mild cognitive impairment, from raw EEG recordings to a published paper.",
    highlights: [
      "Data collection: organized EEG recordings and cognitive test results into analysis-ready datasets.",
      "Data pipelines: built Python batch pipelines to clean, transform and prepare high-dimensional data (ICA, segmentation).",
      "Data analysis: engineered features across EEG frequency bands and measured brain connectivity to find patterns linked to cognitive decline.",
      "Machine learning: trained Random Forest models combining EEG and cognitive data, reaching 87% classification accuracy.",
      "Reporting: created charts and reports that made results clear for clinicians and researchers.",
      "Documentation: recorded data sources, transformation steps and methods so the work could be reproduced.",
      "Publication: first author of a peer-reviewed paper in Frontiers in Computational Neuroscience (2021)."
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
