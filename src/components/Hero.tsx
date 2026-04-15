import { motion } from "motion/react";

export default function Hero() {
  return (
    <motion.section 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-card rounded-[32px] p-8 shadow-[0_4px_20px_rgba(0,0,0,0.03)] border border-border"
    >
      <h2 className="text-2xl md:text-3xl font-heading font-normal not-italic text-primary mb-4">
        Welcome to the ASD Analysis Suite
      </h2>
      <p className="text-muted-foreground leading-relaxed max-w-3xl">
        This platform provides an objective, non-invasive screening tool for Autism Spectrum Disorder in children. By analyzing facial expressions and morphology using the VGG19 CNN architecture, we can identify subtle patterns indicative of ASD with high precision.
      </p>
    </motion.section>
  );
}
