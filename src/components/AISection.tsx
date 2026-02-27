import { motion } from "framer-motion";
import { Shield, Bug, Lock, Fingerprint, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

const useCases = [
  {
    icon: Bug,
    title: "Malware Analysis",
    desc: "Identifique comportamentos maliciosos, payloads ofuscados e técnicas de evasão em binários suspeitos.",
    stat: "12K+",
    statLabel: "amostras analisadas",
  },
  {
    icon: Shield,
    title: "Vulnerability Research",
    desc: "Descubra vulnerabilidades zero-day com análise automatizada de fluxo de dados e detecção de padrões.",
    stat: "340+",
    statLabel: "CVEs descobertos",
  },
  {
    icon: Lock,
    title: "Software Protection",
    desc: "Analise e fortaleça mecanismos de proteção, DRM e ofuscação de código proprietário.",
    stat: "99.2%",
    statLabel: "taxa de detecção",
  },
  {
    icon: Fingerprint,
    title: "Digital Forensics",
    desc: "Reconstrua timelines de execução, recupere artefatos e rastreie indicadores de comprometimento.",
    stat: "5min",
    statLabel: "tempo médio de análise",
  },
];

const AISection = () => {
  const navigate = useNavigate();

  return (
    <section id="ai-assistant" className="py-24">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-14 text-center"
        >
          <p className="mb-2 font-mono text-xs font-medium uppercase tracking-widest text-primary">
            // use_cases
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Built for Security Professionals
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-sm text-muted-foreground">
            Da análise de malware à forense digital — ferramentas projetadas para cada etapa do seu workflow.
          </p>
        </motion.div>

        <div className="grid gap-4 sm:grid-cols-2">
          {useCases.map((uc, i) => (
            <motion.div
              key={uc.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="group relative rounded-lg border bg-card p-6 shadow-card transition-all duration-300 hover:shadow-card-hover hover:border-primary/30 overflow-hidden"
            >
              <div className="absolute top-4 right-4 text-right">
                <div className="font-mono text-2xl font-bold text-primary">{uc.stat}</div>
                <div className="font-mono text-[10px] text-muted-foreground uppercase tracking-wider">{uc.statLabel}</div>
              </div>
              <div className="mb-4 flex h-9 w-9 items-center justify-center rounded-md border border-primary/20 bg-primary/10 text-primary">
                <uc.icon className="h-4 w-4" />
              </div>
              <h3 className="mb-1.5 font-mono text-sm font-semibold text-foreground">
                {uc.title}
              </h3>
              <p className="text-xs leading-relaxed text-muted-foreground max-w-[70%]">
                {uc.desc}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-10 text-center"
        >
          <Button
            size="lg"
            className="gap-2 font-mono text-sm"
            onClick={() => navigate("/ai-assistant")}
          >
            Try AI Assistant
            <ArrowRight className="h-4 w-4" />
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

export default AISection;
