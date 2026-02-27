import { useEffect } from "react";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ToolsSection from "@/components/ToolsSection";
import WorkspaceShowcase from "@/components/WorkspaceShowcase";
import AISection from "@/components/AISection";
import ControlFlowGraph from "@/components/ControlFlowGraph";
import Footer from "@/components/Footer";

const Index = () => {
  useEffect(() => {
    // Load Spline viewer script
    const script = document.createElement("script");
    script.type = "module";
    script.src = "https://unpkg.com/@splinetool/viewer@1.12.61/build/spline-viewer.js";
    document.head.appendChild(script);
    return () => {
      document.head.removeChild(script);
    };
  }, []);

  return (
    <div className="relative min-h-screen">
      {/* Spline 3D Background */}
      <div className="fixed inset-0 z-0">
        {/* @ts-ignore */}
        <spline-viewer
          url="https://prod.spline.design/AZxZmv8TiukcJSaQ/scene.splinecode"
          style={{ width: "100%", height: "100%" }}
        />
        {/* Overlay to darken and ensure readability */}
        <div className="absolute inset-0 bg-background/70 backdrop-blur-[2px]" />
      </div>

      {/* Content */}
      <div className="relative z-10">
        <Navbar />
        <HeroSection />
        <ToolsSection />
        <WorkspaceShowcase />
        <AISection />
        <ControlFlowGraph />
        <Footer />
      </div>
    </div>
  );
};

export default Index;
