import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Bot, User, Send, Terminal as TerminalIcon, ArrowLeft, Loader2,
  FolderTree, File, ChevronRight, ChevronDown, Bug, Play, Pause,
  SkipForward, RotateCcw, HardDrive, Cpu, MemoryStick,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { cn } from "@/lib/utils";

// ─── Types ───────────────────────────────────────────────
interface Message { id: number; role: "user" | "bot"; text: string }

interface FileNode {
  name: string;
  type: "file" | "folder";
  children?: FileNode[];
  size?: string;
  icon?: string;
}

// ─── Data ────────────────────────────────────────────────
const fileTree: FileNode[] = [
  {
    name: "target.exe", type: "folder", children: [
      { name: ".text", type: "file", size: "42 KB" },
      { name: ".rdata", type: "file", size: "18 KB" },
      { name: ".data", type: "file", size: "4 KB" },
      { name: ".rsrc", type: "file", size: "12 KB" },
      { name: ".reloc", type: "file", size: "2 KB" },
    ]
  },
  {
    name: "Imports", type: "folder", children: [
      { name: "kernel32.dll", type: "file", size: "5 funcs" },
      { name: "user32.dll", type: "file", size: "3 funcs" },
      { name: "advapi32.dll", type: "file", size: "2 funcs" },
      { name: "ws2_32.dll", type: "file", size: "4 funcs" },
    ]
  },
  {
    name: "Exports", type: "folder", children: [
      { name: "DllMain", type: "file", size: "0x1000" },
    ]
  },
  { name: "strings.txt", type: "file", size: "8 KB" },
  { name: "analysis.json", type: "file", size: "24 KB" },
];

const hexData = [
  { offset: "00000000", hex: "4D 5A 90 00 03 00 00 00  04 00 00 00 FF FF 00 00", ascii: "MZ.............." },
  { offset: "00000010", hex: "B8 00 00 00 00 00 00 00  40 00 00 00 00 00 00 00", ascii: "........@......." },
  { offset: "00000020", hex: "00 00 00 00 00 00 00 00  00 00 00 00 00 00 00 00", ascii: "................" },
  { offset: "00000030", hex: "00 00 00 00 00 00 00 00  00 00 00 00 E8 00 00 00", ascii: "................" },
  { offset: "00000040", hex: "0E 1F BA 0E 00 B4 09 CD  21 B8 01 4C CD 21 54 68", ascii: "........!..L.!Th" },
  { offset: "00000050", hex: "69 73 20 70 72 6F 67 72  61 6D 20 63 61 6E 6E 6F", ascii: "is program canno" },
  { offset: "00000060", hex: "74 20 62 65 20 72 75 6E  20 69 6E 20 44 4F 53 20", ascii: "t be run in DOS " },
  { offset: "00000070", hex: "6D 6F 64 65 2E 0D 0D 0A  24 00 00 00 00 00 00 00", ascii: "mode....$......." },
  { offset: "00000080", hex: "50 45 00 00 4C 01 05 00  A3 89 B2 51 00 00 00 00", ascii: "PE..L......Q...." },
  { offset: "00000090", hex: "00 00 00 00 E0 00 0F 01  0B 01 06 00 00 60 00 00", ascii: ".............`.." },
  { offset: "000000A0", hex: "00 30 00 00 00 00 00 00  00 10 00 00 00 10 00 00", ascii: ".0.............." },
  { offset: "000000B0", hex: "00 70 00 00 00 00 40 00  00 10 00 00 00 02 00 00", ascii: ".p....@........." },
];

const terminalLines = [
  { type: "cmd" as const, text: "$ ./reverseai analyze target.exe" },
  { type: "out" as const, text: "[*] Loading PE32 binary..." },
  { type: "out" as const, text: "[*] Entry point: 0x00401000" },
  { type: "out" as const, text: "[*] Sections: .text .rdata .data .rsrc .reloc" },
  { type: "out" as const, text: "[+] Detected 47 imported functions" },
  { type: "warn" as const, text: "[!] Anti-debug: IsDebuggerPresent at 0x401A3F" },
  { type: "out" as const, text: "[+] Suspicious strings found: 4" },
  { type: "ok" as const, text: "[✓] Analysis complete — report saved" },
];

const debuggerState = {
  registers: [
    { name: "EAX", value: "0x00000001" },
    { name: "EBX", value: "0x7FFD9000" },
    { name: "ECX", value: "0x00401000" },
    { name: "EDX", value: "0x00000000" },
    { name: "ESI", value: "0x00000000" },
    { name: "EDI", value: "0x00000000" },
    { name: "EBP", value: "0x0019FF74" },
    { name: "ESP", value: "0x0019FF60" },
    { name: "EIP", value: "0x00401015" },
  ],
  flags: "CF=0 ZF=0 SF=0 OF=0",
  breakpoints: [
    { addr: "0x00401000", status: "hit", label: "entry" },
    { addr: "0x00401A3F", status: "pending", label: "anti-debug" },
    { addr: "0x0040102B", status: "pending", label: "ExitProcess" },
  ],
  stack: [
    { addr: "0019FF60", value: "00000000" },
    { addr: "0019FF64", value: "00401000" },
    { addr: "0019FF68", value: "7FFD9000" },
    { addr: "0019FF6C", value: "0019FF74" },
    { addr: "0019FF70", value: "0040102B" },
    { addr: "0019FF74", value: "0019FFC0" },
  ],
};

const simulatedResponses: Record<string, string> = {
  default: "I can help with binary analysis, malware detection, vulnerability research, and more. Try commands like `help`, `analyze`, `malware`, or `strings`.",
  hello: "Hello! I'm the ReverseAI Assistant. I can analyze binaries, decompile functions, detect malware patterns, and map dependencies.",
  help: "**Available commands:**\n• `analyze <file>` — Run full binary analysis\n• `decompile <addr>` — Decompile function at address\n• `strings` — Extract readable strings\n• `imports` — List imported functions\n• `xrefs <func>` — Find cross-references\n• `malware` — Run threat scan",
  analyze: "```\n[*] Loading: target.exe\n[*] PE32 | x86 | 5 sections\n[*] Entry: 0x00401000\n[+] 47 imports, 1 export\n[!] 23 suspicious patterns\n[!] Anti-debug at 0x401A3F\n```",
  malware: "🔍 **Threat Indicators:**\n1. Anti-Debug — `IsDebuggerPresent` at `0x401A3F`\n2. Registry Persistence — `RegSetValueExA` → Run key\n3. C2 Communication — URL at `0x40B120`\n4. High entropy `.text` section (7.8/8.0)\n\n⚠️ Confidence: **High**",
  strings: "```\n0x402010: \"kernel32.dll\"\n0x402020: \"GetProcAddress\"\n0x402054: \"http://c2.evil.com/gate.php\"\n0x402080: \"SOFTWARE\\\\...\\\\Run\"\n0x4020C0: \"mutex_xK9#mZ\"\n```",
};

function getResponse(input: string): string {
  const l = input.toLowerCase().trim();
  if (l.includes("hello") || l.includes("hi") || l.includes("oi")) return simulatedResponses.hello;
  if (l.includes("help") || l.includes("ajuda")) return simulatedResponses.help;
  if (l.includes("analy") || l.includes("analis")) return simulatedResponses.analyze;
  if (l.includes("malware") || l.includes("virus")) return simulatedResponses.malware;
  if (l.includes("string")) return simulatedResponses.strings;
  return simulatedResponses.default;
}

// ─── Sub-components ──────────────────────────────────────

function FileTreeNode({ node, depth = 0 }: { node: FileNode; depth?: number }) {
  const [open, setOpen] = useState(depth === 0);
  const [selected, setSelected] = useState(false);

  if (node.type === "folder") {
    return (
      <div>
        <button
          onClick={() => setOpen(!open)}
          className="flex w-full items-center gap-1 px-2 py-1 hover:bg-primary/5 rounded text-left font-mono text-[11px]"
          style={{ paddingLeft: `${depth * 12 + 8}px` }}
        >
          {open ? <ChevronDown className="h-3 w-3 text-muted-foreground" /> : <ChevronRight className="h-3 w-3 text-muted-foreground" />}
          <FolderTree className="h-3 w-3 text-asm-yellow" />
          <span className="text-foreground">{node.name}</span>
        </button>
        {open && node.children?.map((child, i) => (
          <FileTreeNode key={i} node={child} depth={depth + 1} />
        ))}
      </div>
    );
  }

  return (
    <button
      onClick={() => setSelected(!selected)}
      className={cn(
        "flex w-full items-center gap-1 px-2 py-1 rounded text-left font-mono text-[11px] hover:bg-primary/5",
        selected && "bg-primary/10"
      )}
      style={{ paddingLeft: `${depth * 12 + 8}px` }}
    >
      <File className="h-3 w-3 text-muted-foreground" />
      <span className="text-foreground flex-1">{node.name}</span>
      {node.size && <span className="text-muted-foreground text-[9px]">{node.size}</span>}
    </button>
  );
}

type ActivePanel = "files" | "terminal" | "debugger" | "hex";

// ─── Main ────────────────────────────────────────────────
const AIAssistant = () => {
  const navigate = useNavigate();
  const [messages, setMessages] = useState<Message[]>([
    { id: 0, role: "bot", text: "ReverseAI Assistant online. Upload a binary or describe what you need to analyze." },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [activePanel, setActivePanel] = useState<ActivePanel>("hex");
  const [termInput, setTermInput] = useState("");
  const [termHistory, setTermHistory] = useState(terminalLines);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, isTyping]);

  const handleSend = () => {
    if (!input.trim() || isTyping) return;
    const userMsg: Message = { id: Date.now(), role: "user", text: input.trim() };
    setMessages((prev) => [...prev, userMsg]);
    const cur = input;
    setInput("");
    setIsTyping(true);
    setTimeout(() => {
      setMessages((prev) => [...prev, { id: Date.now() + 1, role: "bot", text: getResponse(cur) }]);
      setIsTyping(false);
    }, 600 + Math.random() * 800);
  };

  const handleTermSubmit = () => {
    if (!termInput.trim()) return;
    setTermHistory((prev) => [
      ...prev,
      { type: "cmd", text: `$ ${termInput}` },
      { type: "out", text: `[*] Command "${termInput}" executed.` },
    ]);
    setTermInput("");
  };

  const panels: { id: ActivePanel; label: string; icon: React.ElementType }[] = [
    { id: "files", label: "Explorer", icon: FolderTree },
    { id: "hex", label: "Hex View", icon: HardDrive },
    { id: "terminal", label: "Terminal", icon: TerminalIcon },
    { id: "debugger", label: "Debugger", icon: Bug },
  ];

  return (
    <div className="h-screen bg-background flex flex-col overflow-hidden">
      {/* Header */}
      <header className="border-b bg-card/80 backdrop-blur-lg shrink-0 z-50">
        <div className="flex h-11 items-center justify-between px-3">
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm" className="h-7 gap-1 font-mono text-[10px] px-2" onClick={() => navigate("/")}>
              <ArrowLeft className="h-3 w-3" /> Back
            </Button>
            <div className="h-4 w-px bg-border" />
            <Bot className="h-3.5 w-3.5 text-primary" />
            <span className="font-mono text-xs font-bold text-primary">ReverseAI</span>
            <span className="font-mono text-[10px] text-muted-foreground">workspace</span>
          </div>
          <span className="flex items-center gap-1.5 font-mono text-[10px] text-muted-foreground">
            target.exe — PE32 | x86
            <span className="h-1.5 w-1.5 rounded-full bg-success animate-pulse" />
          </span>
        </div>
      </header>

      {/* Main workspace */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left: Panel selector + panel content */}
        <div className="flex border-r shrink-0">
          {/* Icon sidebar */}
          <div className="w-10 bg-card/50 border-r flex flex-col items-center py-2 gap-1">
            {panels.map((p) => (
              <button
                key={p.id}
                onClick={() => setActivePanel(p.id)}
                className={cn(
                  "h-8 w-8 flex items-center justify-center rounded transition-colors",
                  activePanel === p.id ? "bg-primary/15 text-primary" : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
                )}
                title={p.label}
              >
                <p.icon className="h-3.5 w-3.5" />
              </button>
            ))}
          </div>

          {/* Panel content */}
          <div className="w-56 bg-card/30 overflow-y-auto">
            <div className="px-3 py-2 border-b">
              <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                {panels.find((p) => p.id === activePanel)?.label}
              </span>
            </div>

            {activePanel === "files" && (
              <div className="py-1">
                {fileTree.map((node, i) => (
                  <FileTreeNode key={i} node={node} />
                ))}
              </div>
            )}

            {activePanel === "debugger" && (
              <div className="p-2 space-y-3">
                {/* Controls */}
                <div className="flex gap-1">
                  {[
                    { icon: Play, label: "Run", color: "text-success" },
                    { icon: Pause, label: "Pause", color: "text-warning" },
                    { icon: SkipForward, label: "Step", color: "text-asm-cyan" },
                    { icon: RotateCcw, label: "Reset", color: "text-muted-foreground" },
                  ].map((btn) => (
                    <button key={btn.label} title={btn.label} className={cn("h-6 w-6 flex items-center justify-center rounded hover:bg-muted/50", btn.color)}>
                      <btn.icon className="h-3 w-3" />
                    </button>
                  ))}
                </div>

                {/* Registers */}
                <div>
                  <div className="font-mono text-[9px] text-muted-foreground uppercase tracking-wider mb-1">Registers</div>
                  <div className="space-y-0.5">
                    {debuggerState.registers.map((r) => (
                      <div key={r.name} className="flex justify-between font-mono text-[10px]">
                        <span className="text-asm-cyan">{r.name}</span>
                        <span className={cn("text-foreground", r.name === "EIP" && "text-primary font-bold")}>{r.value}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Flags */}
                <div>
                  <div className="font-mono text-[9px] text-muted-foreground uppercase tracking-wider mb-1">Flags</div>
                  <div className="font-mono text-[10px] text-asm-yellow">{debuggerState.flags}</div>
                </div>

                {/* Breakpoints */}
                <div>
                  <div className="font-mono text-[9px] text-muted-foreground uppercase tracking-wider mb-1">Breakpoints</div>
                  <div className="space-y-0.5">
                    {debuggerState.breakpoints.map((bp) => (
                      <div key={bp.addr} className="flex items-center gap-1.5 font-mono text-[10px]">
                        <span className={cn("h-1.5 w-1.5 rounded-full", bp.status === "hit" ? "bg-destructive" : "bg-muted-foreground/40")} />
                        <span className="text-foreground">{bp.addr}</span>
                        <span className="text-muted-foreground text-[9px]">{bp.label}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Stack */}
                <div>
                  <div className="font-mono text-[9px] text-muted-foreground uppercase tracking-wider mb-1">Stack</div>
                  <div className="space-y-0.5">
                    {debuggerState.stack.map((s) => (
                      <div key={s.addr} className="flex justify-between font-mono text-[10px]">
                        <span className="text-muted-foreground">{s.addr}</span>
                        <span className="text-foreground">{s.value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activePanel === "terminal" && (
              <div className="p-2">
                <div className="space-y-0.5 mb-2">
                  {termHistory.slice(-12).map((line, i) => (
                    <div key={i} className={cn(
                      "font-mono text-[10px] leading-4",
                      line.type === "cmd" && "text-primary",
                      line.type === "out" && "text-foreground",
                      line.type === "warn" && "text-warning",
                      line.type === "ok" && "text-success",
                    )}>
                      {line.text}
                    </div>
                  ))}
                </div>
                <div className="flex items-center gap-1 border rounded px-1.5 py-1 bg-background">
                  <span className="font-mono text-[10px] text-primary">$</span>
                  <input
                    type="text"
                    value={termInput}
                    onChange={(e) => setTermInput(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleTermSubmit()}
                    className="flex-1 bg-transparent font-mono text-[10px] text-foreground outline-none"
                    placeholder="command..."
                  />
                </div>
              </div>
            )}

            {activePanel === "hex" && (
              <div className="p-1 text-[9px] font-mono leading-4 overflow-x-auto">
                <div className="text-muted-foreground px-1 py-0.5 border-b mb-1">
                  Offset&nbsp;&nbsp;&nbsp;00 01 02 03 04 05 06 07
                </div>
                {hexData.slice(0, 8).map((row, i) => (
                  <div key={i} className={cn("flex gap-1 px-1 py-px rounded", i === 0 && "bg-primary/5")}>
                    <span className="text-muted-foreground shrink-0">{row.offset.slice(-4)}</span>
                    <span className="text-asm-cyan">{row.hex.slice(0, 24)}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Center: Main content area */}
        <div className="flex-1 flex flex-col overflow-hidden">
          {/* Hex viewer main */}
          <div className="flex-1 flex overflow-hidden">
            {/* Hex dump full view */}
            <div className="flex-1 overflow-auto border-r">
              <div className="flex items-center justify-between border-b px-3 py-1.5 bg-card/50">
                <span className="font-mono text-[10px] text-foreground">Hex Dump — target.exe</span>
                <span className="font-mono text-[9px] text-muted-foreground">PE32 | Offset 0x00000000</span>
              </div>
              <div className="p-2 overflow-x-auto">
                <table className="w-full font-mono text-[10px] leading-5">
                  <thead>
                    <tr className="text-muted-foreground">
                      <th className="text-left pr-3 font-normal">Offset</th>
                      <th className="text-left pr-3 font-normal">Hex</th>
                      <th className="text-left font-normal">ASCII</th>
                    </tr>
                  </thead>
                  <tbody>
                    {hexData.map((row, i) => (
                      <tr key={i} className={cn("hover:bg-primary/5", i === 0 && "bg-asm-highlight")}>
                        <td className="pr-3 text-muted-foreground select-none whitespace-nowrap">{row.offset}</td>
                        <td className="pr-3 text-asm-cyan whitespace-pre">{row.hex}</td>
                        <td className="text-asm-comment whitespace-pre">{row.ascii}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* AI Chat */}
            <div className="w-80 flex flex-col bg-card/30 shrink-0">
              <div className="flex items-center gap-2 border-b px-3 py-1.5 bg-card/50">
                <Bot className="h-3 w-3 text-primary" />
                <span className="font-mono text-[10px] font-medium text-foreground">AI Assistant</span>
                <span className="ml-auto flex items-center gap-1 font-mono text-[9px] text-muted-foreground">
                  online <span className="h-1 w-1 rounded-full bg-success animate-pulse" />
                </span>
              </div>

              <div ref={scrollRef} className="flex-1 overflow-y-auto p-3 space-y-3">
                <AnimatePresence initial={false}>
                  {messages.map((m) => (
                    <motion.div
                      key={m.id}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.2 }}
                      className={cn("flex gap-2", m.role === "user" && "flex-row-reverse")}
                    >
                      <div className={cn(
                        "flex h-5 w-5 shrink-0 items-center justify-center rounded",
                        m.role === "bot" ? "border border-primary/30 bg-primary/10 text-primary" : "border bg-secondary text-muted-foreground"
                      )}>
                        {m.role === "bot" ? <Bot className="h-2.5 w-2.5" /> : <User className="h-2.5 w-2.5" />}
                      </div>
                      <div className={cn(
                        "rounded-md px-2.5 py-1.5 font-mono text-[10px] leading-relaxed max-w-[85%] whitespace-pre-wrap",
                        m.role === "bot" ? "bg-secondary/50 border text-foreground" : "bg-primary/10 border border-primary/20 text-primary"
                      )}>
                        {m.text}
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>

                {isTyping && (
                  <div className="flex gap-2">
                    <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded border border-primary/30 bg-primary/10 text-primary">
                      <Bot className="h-2.5 w-2.5" />
                    </div>
                    <div className="rounded-md px-2.5 py-1.5 bg-secondary/50 border">
                      <Loader2 className="h-3 w-3 text-primary animate-spin" />
                    </div>
                  </div>
                )}
              </div>

              {/* Quick commands */}
              <div className="px-3 py-1.5 flex gap-1 flex-wrap border-t">
                {["help", "analyze", "malware", "strings"].map((cmd) => (
                  <button
                    key={cmd}
                    onClick={() => { setInput(cmd); inputRef.current?.focus(); }}
                    className="rounded border bg-secondary/50 px-2 py-0.5 font-mono text-[9px] text-muted-foreground hover:text-primary hover:border-primary/30 transition-colors"
                  >
                    {cmd}
                  </button>
                ))}
              </div>

              {/* Input */}
              <div className="border-t px-3 py-2">
                <div className="flex items-center gap-1.5 rounded border bg-background px-2 py-1.5">
                  <TerminalIcon className="h-3 w-3 text-muted-foreground shrink-0" />
                  <input
                    ref={inputRef}
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleSend()}
                    placeholder="Ask AI..."
                    className="flex-1 bg-transparent font-mono text-[10px] text-foreground placeholder:text-muted-foreground outline-none"
                  />
                  <button onClick={handleSend} disabled={!input.trim() || isTyping} className="text-primary hover:text-primary/80 disabled:opacity-30">
                    <Send className="h-3 w-3" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom terminal */}
          <div className="h-32 border-t bg-card/30 shrink-0 flex flex-col">
            <div className="flex items-center gap-2 border-b px-3 py-1 bg-card/50">
              <TerminalIcon className="h-3 w-3 text-primary" />
              <span className="font-mono text-[10px] font-medium text-foreground">Terminal</span>
            </div>
            <div className="flex-1 overflow-y-auto p-2 space-y-0.5">
              {termHistory.map((line, i) => (
                <div key={i} className={cn(
                  "font-mono text-[10px] leading-4",
                  line.type === "cmd" && "text-primary",
                  line.type === "out" && "text-foreground",
                  line.type === "warn" && "text-warning",
                  line.type === "ok" && "text-success",
                )}>
                  {line.text}
                </div>
              ))}
            </div>
            <div className="border-t px-2 py-1">
              <div className="flex items-center gap-1">
                <span className="font-mono text-[10px] text-primary">$</span>
                <input
                  type="text"
                  value={termInput}
                  onChange={(e) => setTermInput(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleTermSubmit()}
                  className="flex-1 bg-transparent font-mono text-[10px] text-foreground outline-none"
                  placeholder="Enter command..."
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AIAssistant;
