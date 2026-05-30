import { motion } from "framer-motion";
import { SiMedium } from "react-icons/si";
import { ArrowRight, BookOpen } from "lucide-react";
import { Card, CardContent } from "../ui/card";

const articles = [
  {
    title: "Data Retrieval from FHIR Server: A Practical Guide",
    link: "https://medium.com/@nadiayoussef635/data-retrieval-from-fhir-server-practical-guide-f0af5eb76843"
  },
  {
    title: "AI Analytics with FHIR Data",
    link: "https://medium.com/@nadiayoussef635/ai-analytics-with-fhir-data-e964d1399a89"
  },
  {
    title: "Steps of Deployment of ML Model into Azure",
    link: "https://medium.com/@nadiayoussef635/steps-of-deployment-of-ml-model-into-azure-932ce4f247d4"
  }
];

export default function Writing() {
  return (
    <section id="research" className="py-24 md:py-32">
      <div className="max-w-4xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6">
            <h2 className="text-3xl md:text-5xl font-bold flex items-center gap-4">
              <span className="text-primary font-mono text-xl">05.</span>
              Research & Writing
            </h2>
            <a 
              href="https://medium.com/@nadiayoussef635" 
              target="_blank" 
              rel="noreferrer"
              className="group flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors font-mono text-sm"
            >
              Follow on Medium
              <SiMedium className="w-4 h-4 group-hover:scale-110 transition-transform" />
            </a>
          </div>

          <div className="grid gap-4">
            {articles.map((article, idx) => (
              <motion.div
                key={article.title}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
              >
                <a href={article.link} target="_blank" rel="noreferrer" className="block outline-none">
                  <Card className="bg-card/30 hover:bg-card border-border/50 hover:border-primary/50 transition-all duration-300 group">
                    <CardContent className="p-6 flex items-center justify-between gap-4">
                      <div className="flex items-center gap-4">
                        <div className="bg-background p-3 rounded-md border border-border group-hover:border-primary/30 group-hover:text-primary transition-colors text-muted-foreground">
                          <BookOpen className="w-5 h-5" />
                        </div>
                        <h3 className="font-semibold text-lg text-foreground/90 group-hover:text-primary transition-colors line-clamp-2 md:line-clamp-1">
                          {article.title}
                        </h3>
                      </div>
                      <ArrowRight className="w-5 h-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all flex-shrink-0" />
                    </CardContent>
                  </Card>
                </a>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
