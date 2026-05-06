"use client";

import { Button } from "@/components/ui/button";
import { ArrowRight, Download } from "lucide-react";
import { motion } from "framer-motion";

export function Hero() {
  const handleDownloadCV = () => {
    const cvUrl =
      "https://drive.google.com/file/d/11M2sVeJ7jMwYEoiTom1Ohu1wgzzJPPtu/view?usp=drive_link";
    window.open(cvUrl, "_blank");
  };

  const scrollToContact = () => {
    const contactSection = document.getElementById("contact");
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="home" className="relative pt-24 pb-16 md:pt-40 md:pb-32 overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10">
        <div className="absolute top-[-10%] left-[-5%] w-[40%] h-[40%] bg-primary/10 rounded-full blur-[100px] animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-5%] w-[40%] h-[40%] bg-blue-500/10 rounded-full blur-[100px] animate-pulse" />
      </div>

      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="order-2 md:order-1"
        >
          <div className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-6 border border-primary/20">
            Available for new opportunities
          </div>
          <h1 className="text-4xl md:text-7xl font-extrabold mb-6 tracking-tight">
            <span className="block text-foreground">MIRAF AMARE</span>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-600 block mt-2">
              Fullstack Developer & Automation Specialist
            </span>
          </h1>
          <p className="text-lg text-muted-foreground mb-8 max-w-xl leading-relaxed">
            I build robust full-stack applications and architect advanced automation workflows 
            that streamline operations. With expertise in <strong>React, Node.js, n8n, and Make.com</strong>, 
            I bridge the gap between complex backend logic and intuitive user experiences.
          </p>
          <div className="flex flex-wrap gap-4">
            <Button size="lg" onClick={scrollToContact} className="rounded-full px-8 shadow-lg shadow-primary/20 hover:shadow-primary/40 transition-all">
              Work with me <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            <Button size="lg" variant="outline" onClick={handleDownloadCV} className="rounded-full px-8 backdrop-blur-sm">
              Download CV <Download className="ml-2 h-4 w-4" />
            </Button>
          </div>
          
          <div className="mt-12 flex items-center gap-6">
            <div className="flex -space-x-3">
              {[1, 2, 3].map((i) => (
                <div key={i} className="w-10 h-10 rounded-full border-2 border-background bg-muted overflow-hidden">
                  <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${i + 10}`} alt="client" />
                </div>
              ))}
            </div>
            <p className="text-sm text-muted-foreground">
              <span className="font-bold text-foreground">Trusted by</span> clients for reliable automation & web solutions.
            </p>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="order-1 md:order-2 flex justify-center md:justify-end relative"
        >
          <div className="relative z-10 w-64 h-64 md:w-96 md:h-96 rounded-3xl overflow-hidden shadow-2xl group">
             <div
              className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
              style={{ backgroundImage: "url('/images/miraf.jpg')" }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
          </div>
          {/* Decorative frame */}
          <div className="absolute -inset-4 border border-primary/20 rounded-3xl -z-10 translate-x-4 translate-y-4" />
          <div className="absolute -inset-4 border border-blue-500/20 rounded-3xl -z-10 -translate-x-4 -translate-y-4" />
        </motion.div>
      </div>
    </section>
  );
}
