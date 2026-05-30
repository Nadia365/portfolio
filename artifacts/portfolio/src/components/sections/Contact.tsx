import { motion } from "framer-motion";
import { SiGithub, SiMedium } from "react-icons/si";
import { Mail, Linkedin } from "lucide-react";
import { Card, CardContent } from "../ui/card";

const socials = [
  {
    name: "GitHub",
    icon: <SiGithub className="w-8 h-8" />,
    link: "https://github.com/Nadia365",
    handle: "Nadia365"
  },
  {
    name: "LinkedIn",
    icon: <Linkedin className="w-8 h-8" />,
    link: "https://www.linkedin.com/in/nadiayoussef365/",
    handle: "nadiayoussef365"
  },
  {
    name: "Medium",
    icon: <SiMedium className="w-8 h-8" />,
    link: "https://medium.com/@nadiayoussef635",
    handle: "@nadiayoussef635"
  },
  {
    name: "Email",
    icon: <Mail className="w-8 h-8" />,
    link: "mailto:nadiayoussef635@gmail.com",
    handle: "nadiayoussef635@gmail.com"
  }
];

export default function Contact() {
  return (
    <section id="contact" className="py-24 md:py-32 bg-muted/20 border-t border-border/50">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <span className="text-primary font-mono text-sm mb-4 block tracking-wider uppercase">06. What's Next?</span>
          <h2 className="text-4xl md:text-6xl font-bold mb-6">Let's Connect</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-16 leading-relaxed">
            I'm always open to new opportunities, collaborations, or just a good conversation about data.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-24">
            {socials.map((social, idx) => (
              <motion.div
                key={social.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
              >
                <a href={social.link} target="_blank" rel="noreferrer" className="block outline-none h-full">
                  <Card className="h-full bg-card/40 hover:bg-card border-border/50 hover:border-primary/50 transition-all duration-300 group hover:-translate-y-1">
                    <CardContent className="p-6 flex flex-col items-center justify-center gap-4 text-center h-full">
                      <div className="text-muted-foreground group-hover:text-primary transition-colors">
                        {social.icon}
                      </div>
                      <div>
                        <p className="font-semibold text-foreground mb-1">{social.name}</p>
                        <p className="text-xs font-mono text-muted-foreground truncate w-full max-w-[150px]">
                          {social.handle}
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                </a>
              </motion.div>
            ))}
          </div>

          <footer className="text-sm font-mono text-muted-foreground">
            <p>Designed & Built for Nadia Youssef</p>
            <p className="mt-2 text-xs opacity-60">© {new Date().getFullYear()} All Rights Reserved.</p>
          </footer>
        </motion.div>
      </div>
    </section>
  );
}
