import { motion } from "framer-motion";

const asmListing = [
  { addr: "00401000", instr: "LOAD EAX, [ESP+4]" },
  { addr: "00401004", instr: "CMP EAX, 01h" },
  { addr: "00401007", instr: "JE 0040109C" },
  { addr: "004010A5", instr: "CALL Func_B" },
  { addr: "004010AA", instr: "JMP 004010B0" },
  { addr: "0040109C", instr: "MOV ECX, EAX" },
  { addr: "0040109F", instr: "CALL Func_A" },
  { addr: "004010B0", instr: "RET" },
];

const memoryEntries = [
  { addr: "0040109C", val: "MOV ECX, EAX" },
  { addr: "004010A5", val: "CALL Func_B" },
  { addr: "00402030", val: "CALL Func_A" },
];

// Animated SVG line that draws itself
const AnimatedLine = ({
  d,
  stroke,
  strokeWidth = 1,
  delay = 0,
  duration = 0.6,
  markerEnd,
}: {
  d: string;
  stroke: string;
  strokeWidth?: number;
  delay?: number;
  duration?: number;
  markerEnd?: string;
}) => (
  <motion.path
    d={d}
    stroke={stroke}
    strokeWidth={strokeWidth}
    fill="none"
    markerEnd={markerEnd}
    initial={{ pathLength: 0, opacity: 0 }}
    whileInView={{ pathLength: 1, opacity: 1 }}
    viewport={{ once: true }}
    transition={{ duration, delay, ease: "easeInOut" }}
  />
);

// Animated SVG node (rect + top accent + text)
const AnimatedNode = ({
  x, y, w, h, text, accentColor, delay = 0, textColor,
}: {
  x: number; y: number; w: number; h: number;
  text: string; accentColor?: string; delay?: number; textColor?: string;
}) => (
  <motion.g
    initial={{ opacity: 0, y: 12 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5, delay }}
  >
    <rect x={x} y={y} width={w} height={h} rx={4}
      fill="hsl(var(--card))" stroke="hsl(var(--border))" strokeWidth={1} />
    {accentColor && (
      <line x1={x} y1={y} x2={x + w} y2={y}
        stroke={accentColor} strokeWidth={3} />
    )}
    <text x={x + w / 2} y={y + h / 2 + 4} textAnchor="middle"
      className="font-mono" fill={textColor || "hsl(var(--foreground))"} fontSize={11}>
      {text}
    </text>
  </motion.g>
);

// Animated diamond
const AnimatedDiamond = ({
  cx, cy, size, label, delay = 0,
}: {
  cx: number; cy: number; size: number; label: string; delay?: number;
}) => {
  const half = size / 2;
  const points = `${cx},${cy - half} ${cx + half},${cy} ${cx},${cy + half} ${cx - half},${cy}`;
  return (
    <motion.g
      initial={{ opacity: 0, scale: 0.7 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay, type: "spring", stiffness: 200 }}
    >
      <polygon points={points}
        fill="hsl(var(--secondary))" stroke="hsl(var(--border))" strokeWidth={1} />
      <text x={cx} y={cy + 4} textAnchor="middle"
        className="font-mono" fill="hsl(var(--muted-foreground))" fontSize={9}>
        {label}
      </text>
    </motion.g>
  );
};

// Animated branch label
const AnimatedLabel = ({
  x, y, text, color, delay = 0,
}: {
  x: number; y: number; text: string; color: string; delay?: number;
}) => (
  <motion.text
    x={x} y={y} textAnchor="middle"
    className="font-mono" fill={color} fontSize={9}
    initial={{ opacity: 0 }}
    whileInView={{ opacity: 1 }}
    viewport={{ once: true }}
    transition={{ duration: 0.4, delay }}
  >
    {text}
  </motion.text>
);

// Animated branch info box
const AnimatedBranchBox = ({
  x, y, w, h, addr, label, addrColor, delay = 0,
}: {
  x: number; y: number; w: number; h: number;
  addr: string; label: string; addrColor: string; delay?: number;
}) => (
  <motion.g
    initial={{ opacity: 0, scale: 0.9 }}
    whileInView={{ opacity: 1, scale: 1 }}
    viewport={{ once: true }}
    transition={{ duration: 0.4, delay }}
  >
    <rect x={x} y={y} width={w} height={h} rx={4}
      fill="hsl(var(--secondary))" stroke="hsl(var(--border))" strokeWidth={1} />
    <text x={x + w / 2} y={y + 17} textAnchor="middle"
      className="font-mono" fill={addrColor} fontSize={9} fontWeight={600}>
      {addr}
    </text>
    <text x={x + w / 2} y={y + 32} textAnchor="middle"
      className="font-mono" fill="hsl(var(--muted-foreground))" fontSize={9}>
      {label}
    </text>
  </motion.g>
);

const ControlFlowGraph = () => {
  return (
    <section id="diagram" className="py-24">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-14 text-center"
        >
          <p className="mb-2 font-mono text-xs font-medium uppercase tracking-widest text-primary">
            // control flow
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Control Flow Graph
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-sm text-muted-foreground">
            Visualize branching logic, function calls, and execution paths extracted from binary analysis.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="mx-auto max-w-5xl"
        >
          <div className="rounded-lg border bg-card shadow-card overflow-hidden">
            {/* Window chrome */}
            <div className="flex items-center justify-between border-b px-4 py-2.5">
              <div className="flex items-center gap-2">
                <div className="flex gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-destructive/60" />
                  <span className="h-2.5 w-2.5 rounded-full bg-warning/60" />
                  <span className="h-2.5 w-2.5 rounded-full bg-success/60" />
                </div>
                <span className="font-mono text-[10px] text-muted-foreground ml-2">
                  cfg — main.exe:sub_00401000
                </span>
              </div>
              <div className="flex items-center gap-3">
                <span className="font-mono text-[10px] text-primary flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
                  Live Analysis
                </span>
                <span className="font-mono text-[10px] text-muted-foreground">
                  x86-32
                </span>
              </div>
            </div>

            {/* Main content: Graph + Side panels */}
            <div className="grid grid-cols-1 lg:grid-cols-[1fr_240px] min-h-[520px]">
              {/* SVG Graph */}
              <div className="p-6 flex items-center justify-center overflow-auto border-b lg:border-b-0 lg:border-r">
                <svg
                  viewBox="0 0 460 520"
                  className="w-full max-w-[460px] h-auto"
                  fill="none"
                >
                  {/* Arrowhead defs */}
                  <defs>
                    <marker id="arrowGreen" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
                      <path d="M0,0 L8,3 L0,6" fill="hsl(var(--asm-green))" />
                    </marker>
                    <marker id="arrowYellow" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
                      <path d="M0,0 L8,3 L0,6" fill="hsl(var(--asm-yellow))" />
                    </marker>
                    <marker id="arrowMuted" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
                      <path d="M0,0 L8,3 L0,6" fill="hsl(var(--border))" />
                    </marker>
                    {/* Glow filter for active lines */}
                    <filter id="glowGreen" x="-20%" y="-20%" width="140%" height="140%">
                      <feGaussianBlur stdDeviation="2" result="blur" />
                      <feMerge>
                        <feMergeNode in="blur" />
                        <feMergeNode in="SourceGraphic" />
                      </feMerge>
                    </filter>
                    <filter id="glowYellow" x="-20%" y="-20%" width="140%" height="140%">
                      <feGaussianBlur stdDeviation="2" result="blur" />
                      <feMerge>
                        <feMergeNode in="blur" />
                        <feMergeNode in="SourceGraphic" />
                      </feMerge>
                    </filter>
                  </defs>

                  {/* ===== ENTRY NODE ===== */}
                  <AnimatedNode x={140} y={10} w={180} h={36}
                    text="LOAD EAX, [ESP+4]" accentColor="hsl(var(--asm-blue))" delay={0.2} />

                  {/* Entry → CMP */}
                  <AnimatedLine d="M230,46 L230,72" stroke="hsl(var(--border))"
                    delay={0.4} duration={0.3} markerEnd="url(#arrowMuted)" />

                  {/* ===== CMP NODE ===== */}
                  <AnimatedNode x={155} y={72} w={150} h={36}
                    text="CMP EAX, 01h" delay={0.5} />

                  {/* CMP → Diamond */}
                  <AnimatedLine d="M230,108 L230,132" stroke="hsl(var(--border))"
                    delay={0.7} duration={0.3} markerEnd="url(#arrowMuted)" />

                  {/* ===== DIAMOND ===== */}
                  <AnimatedDiamond cx={230} cy={162} size={60} label="Z?" delay={0.8} />

                  {/* ===== LEFT BRANCH (Z=0) ===== */}
                  <AnimatedLabel x={140} y={155} text="Z=0"
                    color="hsl(var(--asm-yellow))" delay={1.0} />
                  <AnimatedLine d="M190,162 L110,162 L110,218"
                    stroke="hsl(var(--asm-yellow))" strokeWidth={1.5}
                    delay={1.0} duration={0.5} markerEnd="url(#arrowYellow)" />

                  <AnimatedBranchBox x={55} y={218} w={110} h={42}
                    addr="004010A5" label="ELSE Branch"
                    addrColor="hsl(var(--asm-magenta))" delay={1.2} />

                  <AnimatedLine d="M110,260 L110,285"
                    stroke="hsl(var(--border))" delay={1.3} duration={0.3} markerEnd="url(#arrowMuted)" />

                  <AnimatedNode x={45} y={285} w={130} h={36}
                    text="CALL Func_B" accentColor="hsl(var(--asm-magenta))" delay={1.4} />

                  <AnimatedLine d="M110,321 L110,470 L190,470"
                    stroke="hsl(var(--border))" delay={1.5} duration={0.6} markerEnd="url(#arrowMuted)" />

                  {/* ===== RIGHT BRANCH (Z=1) ===== */}
                  <AnimatedLabel x={320} y={155} text="Z=1"
                    color="hsl(var(--asm-green))" delay={1.0} />
                  <AnimatedLine d="M270,162 L350,162 L350,218"
                    stroke="hsl(var(--asm-green))" strokeWidth={1.5}
                    delay={1.0} duration={0.5} markerEnd="url(#arrowGreen)" />

                  <AnimatedBranchBox x={295} y={218} w={110} h={42}
                    addr="0040109C" label="TRUE Branch"
                    addrColor="hsl(var(--asm-green))" delay={1.2} />

                  <AnimatedLine d="M350,260 L350,285"
                    stroke="hsl(var(--border))" delay={1.3} duration={0.3} markerEnd="url(#arrowMuted)" />

                  <AnimatedNode x={285} y={285} w={130} h={36}
                    text="MOV ECX, EAX" accentColor="hsl(var(--asm-green))" delay={1.4} />

                  <AnimatedLine d="M350,321 L350,355"
                    stroke="hsl(var(--border))" delay={1.5} duration={0.3} markerEnd="url(#arrowMuted)" />

                  <AnimatedNode x={285} y={355} w={130} h={36}
                    text="CALL Func_A" accentColor="hsl(var(--asm-green))" delay={1.6} />

                  <AnimatedLine d="M350,391 L350,470 L270,470"
                    stroke="hsl(var(--border))" delay={1.7} duration={0.6} markerEnd="url(#arrowMuted)" />

                  {/* ===== RET NODE ===== */}
                  <AnimatedNode x={190} y={455} w={80} h={36}
                    text="RET" delay={2.0} />
                </svg>
              </div>

              {/* Side panels */}
              <div className="flex flex-col">
                {/* Assembly listing */}
                <div className="flex-1 border-b">
                  <div className="px-3 py-2 border-b">
                    <span className="font-mono text-[10px] font-medium text-muted-foreground uppercase tracking-wider">
                      Assembly
                    </span>
                  </div>
                  <div className="p-2 font-mono text-[10px] leading-6">
                    {asmListing.map((line, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, x: 10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.3, delay: 0.3 + i * 0.08 }}
                        className={`flex gap-2 px-1.5 rounded ${
                          line.addr === "00401007"
                            ? "bg-[hsl(var(--asm-green)/0.08)]"
                            : "hover:bg-[hsl(var(--primary)/0.05)]"
                        }`}
                      >
                        <span className="text-muted-foreground shrink-0 select-none">
                          {line.addr}
                        </span>
                        <span
                          className={
                            line.instr.startsWith("CALL")
                              ? "text-asm-green"
                              : line.instr.startsWith("J")
                                ? "text-asm-magenta"
                                : "text-foreground"
                          }
                        >
                          {line.instr}
                        </span>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* Memory view */}
                <div>
                  <div className="px-3 py-2 border-b">
                    <span className="font-mono text-[10px] font-medium text-muted-foreground uppercase tracking-wider">
                      Memory
                    </span>
                  </div>
                  <div className="p-2 font-mono text-[10px] leading-6">
                    {memoryEntries.map((m, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, x: 10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.3, delay: 0.8 + i * 0.1 }}
                        className="flex gap-2 px-1.5"
                      >
                        <span className="text-asm-cyan shrink-0">{m.addr}</span>
                        <span className="text-foreground">{m.val}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* Stats bar */}
                <div className="mt-auto border-t px-3 py-2.5 flex flex-col gap-1.5">
                  {[
                    { color: "bg-[hsl(var(--asm-green))]", label: "2 branches detected" },
                    { color: "bg-[hsl(var(--asm-magenta))]", label: "3 function calls" },
                    { color: "bg-[hsl(var(--asm-cyan))]", label: "1 return path" },
                  ].map((stat, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: 1.2 + i * 0.15 }}
                      className="flex items-center gap-1.5 font-mono text-[9px] text-muted-foreground"
                    >
                      <span className={`h-1.5 w-1.5 rounded-full ${stat.color}`} />
                      {stat.label}
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>

            {/* Bottom status bar */}
            <div className="flex items-center justify-between border-t px-4 py-1.5 font-mono text-[10px] text-muted-foreground">
              <span>Entry Point: 0x00401000</span>
              <span>Nodes: 8 | Edges: 7</span>
              <span className="text-primary">■ Analyzing</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ControlFlowGraph;
