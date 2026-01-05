import React from "react";
import { motion } from "framer-motion";
import { Sparkles, Music, FileText, CheckCircle2 } from "lucide-react";

const magicPoints = [
  {
    icon: Sparkles,
    title: "מהפך מקצועי",
    description: "היכולת לקחת נגנים חובבים ולהביא אותם לרמת ביצוע של מקצוענים"
  },
  {
    icon: Music,
    title: "רפרטואר עשיר ומגוון",
    description: "לא ננעלים על סגנון אחד. התזמורת תנגן הכל – קלאסי, ישראלי, פופ, ועד פיוטים ומסורת. התאמה מושלמת ל-DNA של התושבים שלכם"
  },
  {
    icon: FileText,
    title: "מעטפת מלאה",
    description: "אלונה לא רק מנצחת. היא כותבת את העיבודים (חיסכון אדיר לרשות!), מפיקה את החזרות ומנהלת את ההרכב מוזיקלית מקצה לקצה"
  }
];

export default function MagicSection() {
  return (
    <section className="py-24 sm:py-32 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-[#FAF8F5]" />
      
      {/* Decorative Circle */}
      <div className="absolute -top-48 -left-48 w-96 h-96 bg-[#C9A962]/5 rounded-full" />
      <div className="absolute -bottom-48 -right-48 w-96 h-96 bg-[#722F37]/5 rounded-full" />

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-[#C9A962] font-medium text-sm tracking-wider uppercase mb-4 block">
            הגישה הייחודית
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6">
            לגרום לכל נגן להישמע 
            <span className="text-[#722F37]"> כמו סולן</span>
          </h2>
          <p className="text-lg text-[#0A0A0A]/60 max-w-2xl mx-auto leading-relaxed">
            הגדולה של מנצח היא לא רק הידע במוזיקה, אלא הגישה לאנשים. 
            אלונה מביאה איתה שילוב נדיר של מקצועיות בלתי מתפשרת יחד עם סבלנות אין-קץ.
          </p>
        </motion.div>

        <div className="grid gap-6">
          {magicPoints.map((point, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="group"
            >
              <div className="bg-white rounded-3xl p-8 sm:p-10 transition-all duration-500 hover:shadow-xl hover:shadow-[#722F37]/5 border border-[#0A0A0A]/5">
                <div className="flex flex-col sm:flex-row gap-6 items-start">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#C9A962] to-[#A08040] flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                    <point.icon className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl sm:text-2xl font-bold mb-3 group-hover:text-[#722F37] transition-colors">
                      {point.title}
                    </h3>
                    <p className="text-[#0A0A0A]/60 leading-relaxed text-lg">
                      {point.description}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Trust Indicators */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-16 flex flex-wrap justify-center gap-8 items-center"
        >
          {["סבלנות אין-קץ", "מקצועיות ללא פשרות", "יצירתיות והתאמה אישית"].map((item, index) => (
            <div key={index} className="flex items-center gap-2 text-[#0A0A0A]/50">
              <CheckCircle2 className="w-5 h-5 text-[#722F37]" />
              <span className="font-medium">{item}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}