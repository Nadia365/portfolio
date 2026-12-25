import { motion } from "framer-motion";
import { SiGithub } from "react-icons/si";
import { FolderGit2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Badge } from "../ui/badge";

const projects = [
  {
    title: "ETL FHIR Healthcare Pipeline",
    description: "Python pipeline that fetches, validates, processes, and analyzes healthcare data from a FHIR server. Focus on Heart Rate Variability observations.",
    tags: ["Python", "FHIR", "ETL", "Healthcare", "Dask"],
    link: "https://github.com/Nadia365/ETL-processing-of-FHIR-data",
    category: "Data Engineering"
  },
  {
    title: "Kafka Event Streaming Demo",
    description: "Event-driven architecture using Apache Kafka. Python producer → Kafka topic → consumer → PostgreSQL.",
    tags: ["Kafka", "Python", "Docker", "PostgreSQL"],
    link: "https://github.com/Nadia365/demoRepo-kafka",
    category: "Data Engineering"
  },
  {
    title: "Airflow Weather Data Pipeline",
    description: "Apache Airflow pipeline to fetch, transform, and store Portland weather data from OpenWeatherMap API into MinIO bucket. Runs daily.",
    tags: ["Airflow", "Python", "MinIO", "ETL"],
    link: "https://github.com/Nadia365/Airflow-Weather-Data-Pipeline",
    category: "Data Engineering"
  },
  {
    title: "ML Deployment to Azure",
    description: "Scripts to deploy Keras models (.h5) as web services using Azure ML on Azure Container Instances.",
    tags: ["Azure ML", "Python", "Keras", "ACI"],
    link: "https://github.com/Nadia365/Deployment-of-ML-model-to-Azure",
    category: "Data Engineering"
  },
  {
    title: "Tweet Toxicity Web App",
    description: "Scrapes Twitter data using Twitter API, analyzes mental health tweets for toxicity using NLP. Flask + Docker web app.",
    tags: ["NLP", "Flask", "Docker", "Twitter API"],
    link: "https://github.com/Nadia365/Tweets-WEB-Toxicity",
    category: "Data Engineering"
  },
  {
    title: "CO2 Emission Visualization",
    description: "Cleaned and transformed Berkeley Earth CO2 data. Interactive visualizations including animated world maps and time-series charts.",
    tags: ["Python", "Plotly", "Pandas", "Data Viz"],
    link: "https://github.com/Nadia365/temperature_data_viz",
    category: "SQL & Python"
  },
  {
    title: "User Journey SQL Analysis",
    description: "Query to create customer journey strings from user tracking data. 365DataScience Skill Track project.",
    tags: ["SQL", "Data Analysis"],
    link: "https://github.com/Nadia365/User-tracking",
    category: "SQL & Python"
  },
  {
    title: "Baby Name Trend Analysis",
    description: "Business question case study on baby names dataset, historical trend analysis.",
    tags: ["SQL", "Analytics"],
    link: "https://github.com/Nadia365/Baby-Name-Trend-Analysis-Case-Study",
    category: "SQL & Python"
  },
  {
    title: "Zindi Financial Inclusion Challenge",
    description: "Predicting likelihood of bank account ownership across 4 East African countries. ML classification model.",
    tags: ["Python", "sklearn", "ML"],
    link: "https://github.com/Nadia365/ZindiBeginnerCompetition",
    category: "Competitions"
  }
];

const featured = {
  title: "E-commerce Lakehouse on Databricks",
  category: "Data Engineering",
  summary:
    "A pipeline that turns raw order, customer and product files into data a business can trust, using the Medallion Architecture (Bronze, Silver, Gold).",
  star: [
    {
      label: "Situation",
      text: "E-commerce data arrives as raw JSON files. Files can be sent twice, values can have the wrong type, and nobody is sure which numbers are right.",
    },
    {
      label: "Task",
      text: "Design one central place for this data, where every row is checked, can be traced to its source file, and can be reprocessed safely.",
    },
    {
      label: "Action",
      text: "I used Auto Loader to pick up only new files, then cleaned, deduplicated and validated the rows in PySpark. MERGE updates existing rows, and bad rows go to quarantine tables.",
    },
    {
      label: "Result",
      text: "Loading the same day twice does not duplicate Silver data. Rejected rows are kept with their source file, and any past day can be reprocessed by entering a date. Next: finishing the Gold reporting tables.",
    },
  ],
  tags: ["Databricks", "PySpark", "Delta Lake", "Auto Loader", "Unity Catalog", "SQL"],
  link: "https://github.com/Nadia365/ecommerce-lakehouse-databricks",
};

export default function Projects() {
  return (
    <section id="projects" className="py-24 md:py-32 bg-muted/30">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-6">
            <h2 className="text-3xl md:text-5xl font-bold flex items-center gap-4">
              <span className="text-primary font-mono text-xl">04.</span>
              Projects & Repos
            </h2>
            <a 
              href="https://github.com/Nadia365" 
              target="_blank" 
              rel="noreferrer"
              className="group flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors font-mono text-sm"
            >
              View Full GitHub
              <SiGithub className="w-4 h-4 group-hover:scale-110 transition-transform" />
            </a>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="mb-6"
          >
            <Card className="bg-card/40 hover:bg-card border-primary/30 hover:border-primary/50 transition-all duration-300 group">
              <CardHeader className="pb-4">
                <div className="flex justify-between items-start mb-4">
                  <FolderGit2 className="w-8 h-8 text-primary/70" />
                  <a
                    href={featured.link}
                    target="_blank"
                    rel="noreferrer"
                    className="text-muted-foreground hover:text-primary transition-colors p-2 -m-2"
                    aria-label={`GitHub repo for ${featured.title}`}
                  >
                    <SiGithub className="w-5 h-5" />
                  </a>
                </div>
                <CardTitle className="text-2xl group-hover:text-primary transition-colors">
                  <a href={featured.link} target="_blank" rel="noreferrer" className="outline-none">
                    {featured.title}
                  </a>
                </CardTitle>
                <p className="text-xs font-mono text-muted-foreground mt-2">
                  {featured.category}
                </p>
                <p className="text-foreground/80 leading-relaxed pt-2 max-w-3xl">
                  {featured.summary}
                </p>
              </CardHeader>
              <CardContent>
                <dl className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-6 mb-6">
                  {featured.star.map(item => (
                    <div key={item.label}>
                      <dt className="font-mono text-sm text-primary mb-2">{item.label}</dt>
                      <dd className="text-sm text-foreground/70 leading-relaxed">{item.text}</dd>
                    </div>
                  ))}
                </dl>
                <div className="flex flex-wrap gap-2">
                  {featured.tags.map(tag => (
                    <Badge key={tag} variant="outline" className="font-mono text-[10px] bg-background text-muted-foreground">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project, idx) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: (idx % 3) * 0.1 }}
              >
                <Card className="h-full flex flex-col bg-card/40 hover:bg-card border-border/50 hover:border-primary/50 transition-all duration-300 group">
                  <CardHeader className="pb-4">
                    <div className="flex justify-between items-start mb-4">
                      <FolderGit2 className="w-8 h-8 text-primary/70" />
                      <a 
                        href={project.link}
                        target="_blank"
                        rel="noreferrer"
                        className="text-muted-foreground hover:text-primary transition-colors p-2 -m-2"
                        aria-label={`GitHub repo for ${project.title}`}
                      >
                        <SiGithub className="w-5 h-5" />
                      </a>
                    </div>
                    <CardTitle className="text-xl group-hover:text-primary transition-colors">
                      <a href={project.link} target="_blank" rel="noreferrer" className="outline-none">
                        {project.title}
                      </a>
                    </CardTitle>
                    <p className="text-xs font-mono text-muted-foreground mt-2">
                      {project.category}
                    </p>
                  </CardHeader>
                  <CardContent className="flex-grow flex flex-col justify-between">
                    <p className="text-sm text-foreground/70 mb-6 leading-relaxed">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-2 mt-auto">
                      {project.tags.map(tag => (
                        <Badge key={tag} variant="outline" className="font-mono text-[10px] bg-background text-muted-foreground">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
