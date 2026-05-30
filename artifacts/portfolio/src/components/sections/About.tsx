import { motion } from "framer-motion";
import { Terminal, Network, Activity } from "lucide-react";
import { Card, CardContent } from "../ui/card";

const traits = [
  {
    icon: <Terminal className="w-6 h-6 text-primary" />,
    title: "Self-Taught",
    desc: "Driven by curiosity, mastering modern data stacks through hands-on building."
  },
  {
    icon: <Network className="w-6 h-6 text-primary" />,
    title: "Cross-Disciplinary",
    desc: "Bridging telecom engineering, neurotech research, and implementation analysis."
  },
  {
    icon: <Activity className="w-6 h-6 text-primary" />,
    title: "Healthcare Focus",
    desc: "Specialized in FHIR data, biosignals, and pipelines that impact real outcomes."
  }
];

export default function About() {
  return (
    <section id="about" className="py-24 md:py-32 relative">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="grid md:grid-cols-2 gap-16 items-center"
        >
          <div>
            <h2 className="text-3xl md:text-5xl font-bold mb-8 flex items-center gap-4">
              <span className="text-primary font-mono text-xl">01.</span>
              About Me
            </h2>
            <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
              <p>
                From telecom engineering graduate to neurotech research master to implementation analyst — I followed curiosity straight into data.
              </p>
              <p>
                I am a self-taught analyst and engineer, passionate about data engineering and analytics. My journey hasn't been linear, but every step has built a unique foundation for understanding complex systems.
              </p>
              <p className="text-foreground font-medium border-l-2 border-primary pl-4 py-2">
                I believe data is most powerful when it reveals something that actually matters.
              </p>
            </div>
          </div>
          
          <div className="grid gap-4">
            {traits.map((trait, i) => (
              <motion.div
                key={trait.title}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <Card className="bg-card/50 border-border/50 backdrop-blur-sm hover:border-primary/30 transition-colors">
                  <CardContent className="p-6 flex gap-4">
                    <div className="mt-1 bg-background p-3 rounded-lg border border-border">
                      {trait.icon}
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground text-lg mb-1">{trait.title}</h3>
                      <p className="text-muted-foreground text-sm leading-relaxed">{trait.desc}</p>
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
