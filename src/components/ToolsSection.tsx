import { motion } from "framer-motion";
import {
  Code2,
  FileSearch,
  Cpu,
  Network,
  GitBranch,
  Search,
  ArrowRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const tools = [
  {
    icon: Code2,
    title: "Static Code Analyzer",
    desc: "Deep static analysis with pattern recognition across x86, ARM, MIPS architectures.",
  },
  {
    icon: FileSearch,
    title: "Binary Structure Viewer",
    desc: "Visualize PE, ELF, and Mach-O binary formats with section & header mapping.",
  },
  {
    icon: Cpu,
    title: "Memory Inspector",
    desc: "Real-time memory layout analysis with heap, stack and register visualization.",
  },
  {
    icon: Network,
    title: "API & Packet Analyzer",
    desc: "Intercept and decode network calls with protocol-level deep inspection.",
  },
  {
    icon: GitBranch,
    title: "Architecture Mapper",
    desc: "Generate comprehensive call graphs and architecture diagrams from binaries.",
  },
  {
    icon: Search,
    title: "Dependency Scanner",
    desc: "Detect imported functions, linked libraries, and version vulnerabilities.",
  },
];

const ToolsSection = () => {
  return (
    <section id="tools" className="bg-surface-raised py-24">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-14 text-center"
        >
          <p className="mb-2 font-mono text-xs font-medium uppercase tracking-widest text-primary">
            // toolkit
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Analysis Tools
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-sm text-muted-foreground">
            Six specialized instruments for deep binary analysis and reverse engineering workflows.
          </p>
        </motion.div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {tools.map((tool, i) => (
            <motion.div
              key={tool.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="group rounded-lg border bg-card p-5 shadow-card transition-all duration-300 hover:shadow-card-hover hover:border-primary/30"
            >
              <div className="mb-4 flex h-9 w-9 items-center justify-center rounded-md border border-primary/20 bg-primary/10 text-primary">
                <tool.icon className="h-4 w-4" />
              </div>
              <h3 className="mb-1.5 font-mono text-sm font-semibold text-foreground">
                {tool.title}
              </h3>
              <p className="mb-4 text-xs leading-relaxed text-muted-foreground">
                {tool.desc}
              </p>
              <Button
                variant="ghost"
                size="sm"
                className="gap-1.5 px-0 font-mono text-xs text-primary hover:bg-transparent hover:gap-2.5 transition-all"
              >
                Open Tool
                <ArrowRight className="h-3 w-3" />
              </Button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ToolsSection;
