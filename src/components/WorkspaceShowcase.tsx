import { motion } from "framer-motion";
import { ArrowRight, Monitor } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import workspacePreview from "@/assets/ai-workspace-preview.png";

const WorkspaceShowcase = () => {
  const navigate = useNavigate();

  return (
    <section className="py-24 overflow-hidden">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-10 text-center"
        >
          <p className="mb-2 font-mono text-xs font-medium uppercase tracking-widest text-primary">
            // workspace
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Your Analysis Workspace
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm text-muted-foreground leading-relaxed">
            Um ambiente completo de engenharia reversa. Explore binários com o hex viewer,
            depure com o debugger integrado, execute comandos no terminal — tudo com a
            assistência da IA em tempo real.
          </p>
        </motion.div>

        {/* Screenshot */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="relative mx-auto max-w-5xl"
        >
          {/* Glow behind */}
          <div className="absolute -inset-4 rounded-2xl bg-primary/5 blur-2xl" />

          {/* Window frame */}
          <div className="relative rounded-xl border bg-card shadow-glow overflow-hidden">
            {/* Window chrome */}
            <div className="flex items-center gap-2 border-b px-4 py-2 bg-card">
              <div className="flex gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-destructive/60" />
                <span className="h-2.5 w-2.5 rounded-full bg-warning/60" />
                <span className="h-2.5 w-2.5 rounded-full bg-success/60" />
              </div>
              <span className="font-mono text-[10px] text-muted-foreground ml-2">
                ReverseAI — Workspace
              </span>
              <div className="ml-auto flex items-center gap-1.5">
                <Monitor className="h-3 w-3 text-muted-foreground" />
                <span className="font-mono text-[9px] text-muted-foreground">1920×1080</span>
              </div>
            </div>

            {/* Screenshot image */}
            <img
              src={workspacePreview}
              alt="ReverseAI workspace showing hex viewer, file explorer, terminal and AI assistant"
              className="w-full h-auto"
              loading="lazy"
            />
          </div>
        </motion.div>

        {/* Features list */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-10 flex flex-wrap justify-center gap-6 font-mono text-xs text-muted-foreground"
        >
          {[
            "File Explorer",
            "Hex Viewer",
            "Debugger Integrado",
            "Terminal Interativo",
            "AI Assistant",
          ].map((feat) => (
            <span key={feat} className="flex items-center gap-2">
              <span className="h-1 w-1 rounded-full bg-primary" />
              {feat}
            </span>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-8 text-center"
        >
          <Button
            size="lg"
            className="gap-2 font-mono text-sm"
            onClick={() => navigate("/ai-assistant")}
          >
            Open Workspace
            <ArrowRight className="h-4 w-4" />
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

export default WorkspaceShowcase;
