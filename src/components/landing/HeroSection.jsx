import React from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ChevronDown, Play } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="min-h-screen relative flex items-center justify-center overflow-hidden">
      {/* Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#FAF8F5] via-[#F5F0E8] to-[#EDE6DB]" />
      
      {/* Decorative Elements */}
      <div className="absolute top-20 right-10 w-72 h-72 bg-[#C9A962]/10 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-10 w-96 h-96 bg-[#722F37]/10 rounded-full blur-3xl" />
      
      {/* Musical Notes Decoration */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.1 }}
        transition={{ delay: 1 }}
        className="absolute inset-0 pointer-events-none"
      >
        <div className="absolute top-1/4 left-1/4 text-8xl text-[#722F37]">♪</div>
        <div className="absolute top-1/3 right-1/4 text-6xl text-[#C9A962]">♫</div>
        <div className="absolute bottom-1/3 left-1/3 text-7xl text-[#722F37]">♩</div>
      </motion.div>

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          {/* Badge */}
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full mb-8 shadow-sm"
          >
            <span className="w-2 h-2 bg-[#722F37] rounded-full animate-pulse" />
            <span className="text-sm font-medium text-[#722F37]">מנצחת בינלאומית • מוזיקאית רב-תחומית</span>
          </motion.div>

          {/* Main Headline */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight mb-8">
            <span className="block text-[#0A0A0A]">להפוך את הצלילים</span>
            <span className="block mt-2">
              <span className="bg-gradient-to-l from-[#722F37] via-[#8B3A42] to-[#C9A962] bg-clip-text text-transparent">
                לגאווה מקומית
              </span>
            </span>
          </h1>

          {/* Subheadline */}
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-lg sm:text-xl text-[#0A0A0A]/70 max-w-3xl mx-auto mb-12 leading-relaxed"
          >
            תנו לתושבים שלכם יותר מסתם "חוג". 
            <span className="font-semibold text-[#0A0A0A]"> אלונה ממן </span>
            מקימה ברשות שלכם תזמורת מקצועית שהופכת ללב הפועם של הקהילה. 
            מביצוע ועיבוד ועד הפקה מלאה – אנחנו דואגים להכל.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <Button 
              size="lg"
              className="bg-[#722F37] hover:bg-[#5A252C] text-white rounded-full px-8 py-6 text-lg shadow-xl shadow-[#722F37]/20 transition-all duration-300 hover:scale-105"
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            >
              לתיאום פגישת היכרות
            </Button>
            <Button 
              variant="ghost"
              size="lg"
              className="text-[#0A0A0A]/70 hover:text-[#722F37] rounded-full px-8 py-6 text-lg"
              onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
            >
              <Play className="w-5 h-5 ml-2" />
              גלו את השירותים
            </Button>
          </motion.div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="flex flex-col items-center text-[#0A0A0A]/40 cursor-pointer"
            onClick={() => document.getElementById('need')?.scrollIntoView({ behavior: 'smooth' })}
          >
            <span className="text-sm mb-2">גללו למטה</span>
            <ChevronDown className="w-5 h-5" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}