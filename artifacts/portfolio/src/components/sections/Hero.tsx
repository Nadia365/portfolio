import { motion } from "framer-motion";
import { Button } from "../ui/button";

export default function Hero() {
  const scrollTo = (id: string) => {
    const element = document.querySelector(id);
    if (element) {
      const offsetTop = element.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({
        top: offsetTop,
        behavior: "smooth",
      });
    }
  };

  return (
    <section id="hero" className="relative min-h-[100dvh] flex items-center justify-center overflow-hidden pt-20">
      {/* Abstract Background Texture */}
      <div className="absolute inset-0 z-0 opacity-[0.03] dark:opacity-[0.05] pointer-events-none" 
           style={{
             backgroundImage: `radial-gradient(circle at 2px 2px, currentColor 1px, transparent 0)`,
             backgroundSize: '32px 32px'
           }}
      />
      
      {/* Decorative Glows */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[120px] -z-10 mix-blend-screen" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-primary/10 rounded-full blur-[100px] -z-10 mix-blend-screen" />

      <div className="max-w-4xl mx-auto px-6 z-10 text-center md:text-left w-full flex flex-col md:items-start items-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-block px-3 py-1 mb-6 rounded-full bg-primary/10 text-primary border border-primary/20 font-mono text-sm"
        >
          Databricks Certified Data Engineer Associate
        </motion.div>
        
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-4"
        >
          Nadia Youssef
        </motion.h1>
        
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-2xl md:text-4xl text-muted-foreground font-light mb-8"
        >
          Data Engineer <span className="text-primary font-mono opacity-50">·</span> Data Analyst
        </motion.h2>
        
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-lg md:text-xl max-w-2xl text-foreground/80 mb-10 leading-relaxed text-center md:text-left"
        >
          I turn messy raw data into clean, reliable tables that teams can use. 3+ years of experience with Python, SQL, Databricks and Azure, and a published research background in healthcare data.
        </motion.p>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
        >
          <Button 
            size="lg" 
            className="text-base h-12 px-8 bg-primary hover:bg-primary/90 text-primary-foreground"
            onClick={() => scrollTo('#projects')}
          >
            View My Work
          </Button>
          <Button 
            size="lg" 
            variant="outline" 
            className="text-base h-12 px-8 border-border hover:bg-muted"
            onClick={() => scrollTo('#contact')}
          >
            Get in Touch
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
