import React from "react";
import { motion } from "framer-motion";
import { UserPlus, PenTool, CalendarDays, Mic2 } from "lucide-react";

const services = [
  {
    icon: UserPlus,
    title: "הקמה וגיוס",
    description: "איתור נגנים (נוער או מבוגרים) ובניית ההרכב מאפס"
  },
  {
    icon: PenTool,
    title: "עיבוד והפקה",
    description: "כתיבת עיבודים ייחודיים ומותאמים אישית להרכב הספציפי"
  },
  {
    icon: CalendarDays,
    title: "ליווי שבועי",
    description: "חזרות קבועות, עבודה על טכניקה, סאונד וגיבוש קבוצתי"
  },
  {
    icon: Mic2,
    title: "הופעות וייצוג",
    description: "הכנת התזמורת לטקסים עירוניים, אירועי חגים וקונצרטים חגיגיים"
  }
];

export default function ServicesSection() {
  return (
    <section id="services" className="py-24 sm:py-32 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-white to-[#FAF8F5]" />
      
      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-[#C9A962] font-medium text-sm tracking-wider uppercase mb-4 block">
            מה כולל השירות?
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6">
            חבילת תזמורת 
            <span className="text-[#722F37]"> "מפתח"</span>
          </h2>
          <p className="text-lg text-[#0A0A0A]/60 max-w-2xl mx-auto">
            הכל כלול – מהרגע הראשון ועד לעלייה לבמה
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group"
            >
              <div className="bg-white rounded-3xl p-8 h-full text-center transition-all duration-500 hover:shadow-2xl hover:shadow-[#722F37]/10 hover:-translate-y-2 border border-[#0A0A0A]/5">
                <div className="w-16 h-16 rounded-2xl bg-[#FAF8F5] flex items-center justify-center mx-auto mb-6 group-hover:bg-[#722F37] transition-colors duration-300">
                  <service.icon className="w-8 h-8 text-[#722F37] group-hover:text-white transition-colors duration-300" />
                </div>
                <h3 className="text-lg font-bold mb-3 group-hover:text-[#722F37] transition-colors">
                  {service.title}
                </h3>
                <p className="text-[#0A0A0A]/60 text-sm leading-relaxed">
                  {service.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-16"
        >
          <div className="bg-gradient-to-l from-[#722F37] to-[#5A252C] rounded-3xl p-8 sm:p-12 text-center relative overflow-hidden">
            {/* Decorative Elements */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2" />
            
            <div className="relative z-10">
              <h3 className="text-2xl sm:text-3xl font-bold text-white mb-4">
                כל מה שרשות צריכה – במקום אחד
              </h3>
              <p className="text-white/70 mb-6 max-w-xl mx-auto">
                חיסכון בזמן, בכסף, ובכאב ראש. התמקדו בתוצאות – אנחנו נדאג לכל השאר.
              </p>
              <div className="flex flex-wrap justify-center gap-4 text-sm text-white/60">
                <span>✓ ללא עלויות נסתרות</span>
                <span>✓ תמיכה מלאה לאורך הדרך</span>
                <span>✓ התאמה מלאה לצרכי הרשות</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}