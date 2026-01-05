import React from "react";
import { motion } from "framer-motion";
import { GraduationCap, Globe, Music2, MapPin } from "lucide-react";

const credentials = [
  {
    icon: GraduationCap,
    title: "השכלה אקדמית בכירה",
    description: "תואר ראשון בביצוע וניצוח, ותואר שני במוזיקה"
  },
  {
    icon: Globe,
    title: "ניסיון עולמי",
    description: "כ-10 שנות ניצוח על תזמורות גדולות בארץ ובחו\"ל"
  },
  {
    icon: Music2,
    title: "מוזיקאית רב-כלית",
    description: "שולטת במגוון רחב של כלים, מעבדת ומפיקה מוזיקלית"
  },
  {
    icon: MapPin,
    title: "פריסה ארצית",
    description: "ניהלה והובילה תזמורות והרכבים בצפון, במרכז ובדרום הארץ"
  }
];

export default function AuthoritySection() {
  return (
    <section id="about" className="py-24 sm:py-32 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0A0A0A] to-[#1A1A1A]" />
      
      {/* Decorative Lines */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-1/4 left-0 right-0 h-px bg-gradient-to-l from-transparent via-[#C9A962] to-transparent" />
        <div className="absolute top-2/4 left-0 right-0 h-px bg-gradient-to-l from-transparent via-[#C9A962] to-transparent" />
        <div className="absolute top-3/4 left-0 right-0 h-px bg-gradient-to-l from-transparent via-[#C9A962] to-transparent" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image Side */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative order-2 lg:order-1"
          >
            <div className="aspect-[4/5] rounded-3xl overflow-hidden relative">
              <div className="absolute inset-0 bg-gradient-to-t from-[#722F37]/80 via-transparent to-transparent z-10" />
              <img
                src="https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?q=80&w=2070"
                alt="מנצחת תזמורת"
                className="w-full h-full object-cover"
              />
            </div>
            
            {/* Floating Badge */}
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, type: "spring" }}
              className="absolute -bottom-6 -left-6 bg-white rounded-2xl p-6 shadow-2xl"
            >
              <div className="text-4xl font-bold text-[#722F37]">+10</div>
              <div className="text-sm text-[#0A0A0A]/60">שנות ניסיון</div>
            </motion.div>
          </motion.div>

          {/* Content Side */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="order-1 lg:order-2"
          >
            <span className="text-[#C9A962] font-medium text-sm tracking-wider uppercase mb-4 block">
              מי המנצחת?
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-6">
              אלונה ממן
              <span className="block text-2xl sm:text-3xl font-light text-white/60 mt-2">
                מנצחת, יוצרת, מובילה
              </span>
            </h2>
            <p className="text-lg text-white/70 mb-10 leading-relaxed">
              כשאתם בוחרים באלונה, אתם בוחרים בניסיון בינלאומי ובמקצוענות חסרת פשרות.
            </p>

            <div className="grid sm:grid-cols-2 gap-6">
              {credentials.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="flex gap-4 items-start group"
                >
                  <div className="w-12 h-12 rounded-xl bg-[#722F37]/20 flex items-center justify-center flex-shrink-0 group-hover:bg-[#722F37] transition-colors duration-300">
                    <item.icon className="w-6 h-6 text-[#C9A962]" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-white mb-1">{item.title}</h4>
                    <p className="text-sm text-white/50">{item.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}