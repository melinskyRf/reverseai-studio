import { motion } from "framer-motion";
import { ShieldCheck, AlertTriangle, Clock, FileText, Cpu } from "lucide-react";

const stats = [
  { label: "Files Analyzed", value: "2,847", icon: FileText, change: "+124 today" },
  { label: "Security Status", value: "Secure", icon: ShieldCheck, status: "secure" },
  { label: "Warnings", value: "3", icon: AlertTriangle, status: "warning" },
  { label: "Avg. Analysis", value: "1.4s", icon: Clock, change: "-0.3s vs avg" },
];

const logs = [
  { time: "14:32:01", msg: "[OK]   Binary loaded: target.exe (2.4 MB)", type: "ok" },
  { time: "14:32:02", msg: "[INFO] Parsing PE header... IMAGE_NT_HEADERS found", type: "info" },
  { time: "14:32:02", msg: "[INFO] .text section: 0x00401000 — 0x0042F000", type: "info" },
  { time: "14:32:03", msg: "[OK]   32 sections identified, 47 DLLs imported", type: "ok" },
  { time: "14:32:03", msg: "[WARN] Suspicious import: advapi32.RegSetValueExA", type: "warn" },
  { time: "14:32:04", msg: "[OK]   Call graph generated — 1,247 functions mapped", type: "ok" },
  { time: "14:32:05", msg: "[OK]   String analysis complete — 342 strings extracted", type: "ok" },
  { time: "14:32:05", msg: "[INFO] Analysis complete — 0 critical, 3 warnings", type: "info" },
];

const registers = [
  { name: "EAX", val: "00000001" },
  { name: "EBX", val: "7FFD9000" },
  { name: "ECX", val: "00401000" },
  { name: "EDX", val: "0012FF80" },
  { name: "ESP", val: "0012FFC4" },
  { name: "EBP", val: "0012FFF0" },
  { name: "ESI", val: "00000000" },
  { name: "EDI", val: "00000000" },
  { name: "EIP", val: "0040101F" },
];

const DashboardPreview = () => {
  return (
    <section id="dashboard" className="bg-surface-raised py-24">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-14 text-center"
        >
          <p className="mb-2 font-mono text-xs font-medium uppercase tracking-widest text-primary">
            // dashboard
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Analysis Dashboard
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-sm text-muted-foreground">
            Monitor analysis progress, inspect registers, and manage security status in real-time.
          </p>
        </motion.div>

        {/* Stats */}
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="rounded-lg border bg-card p-4 shadow-card"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">{s.label}</span>
                <s.icon className={`h-3.5 w-3.5 ${
                  s.status === "secure" ? "text-success" :
                  s.status === "warning" ? "text-warning" :
                  "text-muted-foreground"
                }`} />
              </div>
              <div className="mt-2 font-mono text-xl font-bold text-foreground">
                {s.value}
              </div>
              {s.change && (
                <p className="mt-1 font-mono text-[10px] text-muted-foreground">{s.change}</p>
              )}
              {s.status === "secure" && (
                <p className="mt-1 font-mono text-[10px] text-asm-green">All checks passed</p>
              )}
              {s.status === "warning" && (
                <p className="mt-1 font-mono text-[10px] text-asm-yellow">Review recommended</p>
              )}
            </motion.div>
          ))}
        </div>

        <div className="mt-5 grid gap-5 lg:grid-cols-3">
          {/* Logs - 2 cols */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="lg:col-span-2 rounded-lg border bg-card shadow-card"
          >
            <div className="flex items-center justify-between border-b px-4 py-2.5">
              <span className="font-mono text-xs font-medium text-foreground">
                Analysis Log
              </span>
              <span className="flex items-center gap-1.5 font-mono text-[10px] text-muted-foreground">
                live
                <span className="inline-block h-1.5 w-1.5 rounded-full bg-success animate-pulse" />
              </span>
            </div>
            <div className="p-3 font-mono text-[11px] leading-6 overflow-x-auto">
              {logs.map((l, i) => (
                <div key={i} className="flex gap-3">
                  <span className="text-muted-foreground shrink-0">{l.time}</span>
                  <span
                    className={
                      l.type === "ok"
                        ? "text-asm-green"
                        : l.type === "warn"
                          ? "text-asm-yellow"
                          : "text-muted-foreground"
                    }
                  >
                    {l.msg}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Registers - 1 col */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="rounded-lg border bg-card shadow-card"
          >
            <div className="flex items-center gap-2 border-b px-4 py-2.5">
              <Cpu className="h-3.5 w-3.5 text-primary" />
              <span className="font-mono text-xs font-medium text-foreground">
                Registers
              </span>
            </div>
            <div className="p-3 font-mono text-[11px] leading-7">
              {registers.map((r) => (
                <div key={r.name} className="flex justify-between px-1">
                  <span className="text-asm-cyan font-semibold">{r.name}</span>
                  <span className={`${r.name === "EIP" ? "text-asm-green font-bold" : "text-foreground"}`}>
                    0x{r.val}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default DashboardPreview;
