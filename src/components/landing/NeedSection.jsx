import React from "react";
import { motion } from "framer-motion";
import { Star, Users, Award } from "lucide-react";

const features = [
  {
    icon: Award,
    title: "ספינת הדגל של הרשות",
    description: "הרכב ייצוגי שמופיע בטקסים, פסטיבלים ואירועים עירוניים"
  },
  {
    icon: Star,
    title: "חינוך למצוינות",
    description: "מסגרת לנוער ולמבוגרים שרוצים לנגן, להשתפר ולהיות חלק ממשהו גדול"
  },
  {
    icon: Users,
    title: "גשר קהילתי",
    description: "המקום שבו חובבנים הופכים למקצוענים, והתושבים מקבלים גאווה מקומית אמיתית"
  }
];

export default function NeedSection() {
  return (
    <section id="need" className="py-24 sm:py-32 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-white" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-l from-transparent via-[#C9A962]/30 to-transparent" />
      
      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-[#C9A962] font-medium text-sm tracking-wider uppercase mb-4 block">
            למה להקים תזמורת?
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6">
            הרבה מעבר למוזיקה
          </h2>
          <p className="text-lg text-[#0A0A0A]/60 max-w-2xl mx-auto leading-relaxed">
            כל מנהל מחלקת תרבות וכל מנהל מתנ"ס יודע: האתגר הגדול הוא לא רק "להעביר את הזמן", 
            אלא לייצר תרבות אמיתית. לייצר מסגרת שהיא בית.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="group"
            >
              <div className="bg-[#FAF8F5] rounded-3xl p-8 h-full transition-all duration-500 hover:shadow-xl hover:shadow-[#722F37]/5 hover:-translate-y-1">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#722F37] to-[#8B3A42] flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <feature.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-3 group-hover:text-[#722F37] transition-colors">
                  {feature.title}
                </h3>
                <p className="text-[#0A0A0A]/60 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Quote */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-20 text-center"
        >
          <blockquote className="text-2xl sm:text-3xl font-light italic text-[#0A0A0A]/70 max-w-3xl mx-auto">
            "תזמורת עירונית היא לא עוד פעילות ביומן. 
            <span className="text-[#722F37] font-medium not-italic"> היא נקודת אור של תרבות וקהילה.</span>"
          </blockquote>
        </motion.div>
      </div>
    </section>
  );
}