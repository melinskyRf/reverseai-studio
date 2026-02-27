import { motion } from "framer-motion";
import { ArrowRight, Play } from "lucide-react";
import { Button } from "@/components/ui/button";

const asmLines = [
  { addr: "00401000", bytes: "55", op: "PUSH", args: "EBP", color: "text-asm-cyan" },
  { addr: "00401001", bytes: "8BEC", op: "MOV", args: "EBP, ESP", color: "text-asm-cyan" },
  { addr: "00401003", bytes: "83EC 10", op: "SUB", args: "ESP, 0x10", color: "text-asm-cyan" },
  { addr: "00401006", bytes: "C745 FC 00", op: "MOV", args: "DWORD PTR [EBP-4], 0", color: "text-asm-cyan" },
  { addr: "0040100D", bytes: "6A 00", op: "PUSH", args: "0", color: "text-asm-yellow" },
  { addr: "0040100F", bytes: "FF15 08204000", op: "CALL", args: "kernel32.GetModuleHandleA", color: "text-asm-green" },
  { addr: "00401015", bytes: "8945 F8", op: "MOV", args: "DWORD PTR [EBP-8], EAX", color: "text-asm-cyan" },
  { addr: "00401018", bytes: "6A 00", op: "PUSH", args: "0      ; hWndParent = NULL", color: "text-asm-yellow" },
  { addr: "0040101A", bytes: "FF75 F8", op: "PUSH", args: "DWORD PTR [EBP-8]", color: "text-asm-yellow" },
  { addr: "0040101D", bytes: "6A 65", op: "PUSH", args: "65     ; nIDDlgItem", color: "text-asm-yellow" },
  { addr: "0040101F", bytes: "FF15 0C204000", op: "CALL", args: "user32.DialogBoxParamA", color: "text-asm-green" },
  { addr: "00401025", bytes: "85C0", op: "TEST", args: "EAX, EAX", color: "text-asm-cyan" },
  { addr: "00401027", bytes: "74 0A", op: "JE", args: "SHORT 00401033", color: "text-asm-magenta" },
  { addr: "00401029", bytes: "6A 00", op: "PUSH", args: "0      ; ExitCode", color: "text-asm-yellow" },
  { addr: "0040102B", bytes: "FF15 10204000", op: "CALL", args: "kernel32.ExitProcess", color: "text-asm-red" },
];

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden pt-14">
      {/* Background grid + scanlines */}
      <div className="absolute inset-0 grid-pattern opacity-30" />
      <div className="absolute inset-0 scanline opacity-30 pointer-events-none" />
      
      {/* Subtle scan line animation */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent animate-scan" />
      </div>

      <div className="container relative mx-auto px-6">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
          {/* Left: Text */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="mb-6 inline-flex items-center gap-2 rounded border border-primary/20 bg-primary/5 px-3 py-1 font-mono text-xs text-primary"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
              ACTIVE — Analysis Engine Online
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl"
            >
              AI-Powered{" "}
              <span className="text-primary">Reverse</span>
              <br />
              <span className="text-primary">Engineering</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mt-6 max-w-md text-base text-muted-foreground leading-relaxed"
            >
              Understand software architecture with intelligent analysis.
              Decompile, inspect memory, and map dependencies — powered by AI.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="mt-8 flex flex-col gap-3 sm:flex-row"
            >
              <Button size="lg" className="gap-2 font-mono text-sm">
                Start Analysis
                <ArrowRight className="h-4 w-4" />
              </Button>
              <Button variant="outline" size="lg" className="gap-2 font-mono text-sm">
                <Play className="h-4 w-4" />
                View Platform
              </Button>
            </motion.div>
          </div>

          {/* Right: Assembly code window */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="rounded-lg border bg-card shadow-card overflow-hidden"
          >
            {/* Window chrome */}
            <div className="flex items-center justify-between border-b px-4 py-2.5">
              <div className="flex items-center gap-2">
                <div className="flex gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-destructive/60" />
                  <span className="h-2.5 w-2.5 rounded-full bg-warning/60" />
                  <span className="h-2.5 w-2.5 rounded-full bg-success/60" />
                </div>
                <span className="font-mono text-[10px] text-muted-foreground ml-2">
                  disasm — main.exe
                </span>
              </div>
              <span className="font-mono text-[10px] text-muted-foreground">
                x86-32
              </span>
            </div>

            {/* Assembly listing */}
            <div className="p-3 overflow-x-auto max-h-[420px] overflow-y-auto">
              <table className="w-full font-mono text-[11px] leading-6">
                <tbody>
                  {asmLines.map((line, i) => (
                    <motion.tr
                      key={i}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.2, delay: 0.4 + i * 0.04 }}
                      className={`hover:bg-primary/5 ${i === 10 ? "bg-asm-highlight" : ""}`}
                    >
                      <td className="pr-4 text-muted-foreground select-none whitespace-nowrap">
                        {line.addr}
                      </td>
                      <td className="pr-4 text-asm-comment whitespace-nowrap">
                        {line.bytes}
                      </td>
                      <td className={`pr-2 font-semibold whitespace-nowrap ${line.color}`}>
                        {line.op}
                      </td>
                      <td className="text-foreground whitespace-nowrap">
                        {line.args}
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Status bar */}
            <div className="flex items-center justify-between border-t px-4 py-1.5 font-mono text-[10px] text-muted-foreground">
              <span>Entry Point: 0x00401000</span>
              <span className="text-primary">■ Analyzing</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
