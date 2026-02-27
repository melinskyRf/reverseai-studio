import { motion } from "framer-motion";
import { Terminal } from "lucide-react";

const Footer = () => (
  <footer className="border-t py-10">
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="container mx-auto flex flex-col items-center gap-3 px-6 text-center"
    >
      <div className="flex items-center gap-2">
        <Terminal className="h-4 w-4 text-primary" />
        <span className="font-mono text-sm font-bold text-primary">ReverseAI</span>
      </div>
      <p className="font-mono text-[11px] text-muted-foreground">
        © 2026 ReverseAI — Professional reverse engineering platform.
      </p>
    </motion.div>
  </footer>
);

export default Footer;
