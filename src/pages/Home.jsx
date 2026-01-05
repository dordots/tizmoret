import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { 
  Music, 
  Award, 
  Users, 
  Globe, 
  Sparkles, 
  UserCheck, 
  PenTool, 
  Calendar, 
  Star,
  Phone,
  Mail,
  ChevronDown,
  Play,
  CheckCircle2
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

import HeroSection from "@/components/landing/HeroSection.jsx";
import NeedSection from "@/components/landing/NeedSection.jsx";
import AuthoritySection from "@/components/landing/AuthoritySection.jsx";
import MagicSection from "@/components/landing/MagicSection.jsx";
import ServicesSection from "@/components/landing/ServicesSection.jsx";
import ContactSection from "@/components/landing/ContactSection.jsx";

export default function Home() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#0A0A0A] overflow-x-hidden" dir="rtl">
      {/* Floating Nav */}
      <motion.nav 
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrollY > 100 ? "bg-white/90 backdrop-blur-lg shadow-sm" : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#C9A962] to-[#722F37] flex items-center justify-center">
              <Music className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-lg">אלונה ממן</span>
          </div>
          <Button 
            className="bg-[#0A0A0A] hover:bg-[#722F37] text-white rounded-full px-6 transition-all duration-300"
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
          >
            צרו קשר
          </Button>
        </div>
      </motion.nav>

      <HeroSection />
      <NeedSection />
      <AuthoritySection />
      <MagicSection />
      <ServicesSection />
      <ContactSection />

      {/* Footer */}
      <footer className="bg-[#0A0A0A] text-white py-12">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#C9A962] to-[#722F37] flex items-center justify-center">
              <Music className="w-4 h-4 text-white" />
            </div>
            <span className="font-bold">אלונה ממן</span>
          </div>
          <p className="text-white/60 text-sm">
            © {new Date().getFullYear()} כל הזכויות שמורות
          </p>
        </div>
      </footer>
    </div>
  );
}