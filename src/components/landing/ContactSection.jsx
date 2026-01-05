import React, { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Phone, Mail, MessageCircle, Send, CheckCircle } from "lucide-react";

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    organization: "",
    message: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setIsSubmitting(false);
    setIsSubmitted(true);
  };

  return (
    <section id="contact" className="py-24 sm:py-32 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-[#0A0A0A]" />
      
      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-[#722F37]/20 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#C9A962]/10 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-[#C9A962] font-medium text-sm tracking-wider uppercase mb-4 block">
            בואו נדבר
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-6">
            מוכנים להרים את המסך 
            <span className="block text-[#C9A962]">על התזמורת החדשה שלכם?</span>
          </h2>
          <p className="text-lg text-white/60 max-w-2xl mx-auto">
            אל תחכו לשנה הבאה. בואו ניפגש, נבין את הצרכים של הרשות שלכם, 
            ונבנה יחד תוכנית עבודה להקמת תזמורת שתעשה לכם הרבה כבוד.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="bg-white/5 backdrop-blur-sm rounded-3xl p-8 sm:p-10 border border-white/10">
              {isSubmitted ? (
                <motion.div 
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="text-center py-12"
                >
                  <div className="w-20 h-20 rounded-full bg-green-500/20 flex items-center justify-center mx-auto mb-6">
                    <CheckCircle className="w-10 h-10 text-green-500" />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-3">תודה רבה!</h3>
                  <p className="text-white/60">
                    הפנייה שלכם התקבלה. אחזור אליכם בהקדם האפשרי.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="name" className="text-white/80">שם מלא *</Label>
                      <Input
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="bg-white/10 border-white/10 text-white placeholder:text-white/40 focus:border-[#C9A962] rounded-xl h-12"
                        placeholder="איך קוראים לכם?"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone" className="text-white/80">טלפון *</Label>
                      <Input
                        id="phone"
                        name="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                        className="bg-white/10 border-white/10 text-white placeholder:text-white/40 focus:border-[#C9A962] rounded-xl h-12"
                        placeholder="052-557-7802"
                      />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-white/80">אימייל</Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="bg-white/10 border-white/10 text-white placeholder:text-white/40 focus:border-[#C9A962] rounded-xl h-12"
                      placeholder="your@email.com"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="organization" className="text-white/80">שם הרשות / ארגון</Label>
                    <Input
                      id="organization"
                      name="organization"
                      value={formData.organization}
                      onChange={handleChange}
                      className="bg-white/10 border-white/10 text-white placeholder:text-white/40 focus:border-[#C9A962] rounded-xl h-12"
                      placeholder="עיריית / מועצה / מתנ״ס..."
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message" className="text-white/80">ספרו לי קצת על מה שאתם מחפשים</Label>
                    <Textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows={4}
                      className="bg-white/10 border-white/10 text-white placeholder:text-white/40 focus:border-[#C9A962] rounded-xl resize-none"
                      placeholder="סוג התזמורת, קהל יעד, יעדים..."
                    />
                  </div>

                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-gradient-to-l from-[#722F37] to-[#8B3A42] hover:from-[#5A252C] hover:to-[#722F37] text-white rounded-xl h-14 text-lg font-semibold transition-all duration-300 hover:scale-[1.02]"
                  >
                    {isSubmitting ? (
                      <span className="flex items-center gap-2">
                        <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        שולח...
                      </span>
                    ) : (
                      <span className="flex items-center gap-2">
                        <Send className="w-5 h-5" />
                        שליחת פנייה
                      </span>
                    )}
                  </Button>
                </form>
              )}
            </div>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div>
              <h3 className="text-2xl font-bold text-white mb-6">או צרו קשר ישירות</h3>
              <div className="space-y-4">
                <a 
                  href="tel:+972525577802" 
                  className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors group"
                >
                  <div className="w-12 h-12 rounded-xl bg-[#722F37]/20 flex items-center justify-center group-hover:bg-[#722F37] transition-colors">
                    <Phone className="w-5 h-5 text-[#C9A962]" />
                  </div>
                  <div>
                    <div className="text-white/50 text-sm">טלפון</div>
                    <div className="text-white font-medium">052-557-7802</div>
                  </div>
                </a>

                <a 
                  href="mailto:alona.maman55@gmail.com" 
                  className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors group"
                >
                  <div className="w-12 h-12 rounded-xl bg-[#722F37]/20 flex items-center justify-center group-hover:bg-[#722F37] transition-colors">
                    <Mail className="w-5 h-5 text-[#C9A962]" />
                  </div>
                  <div>
                    <div className="text-white/50 text-sm">אימייל</div>
                    <div className="text-white font-medium">alona.maman55@gmail.com</div>
                  </div>
                </a>

                <a 
                  href="https://wa.me/972525577802" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors group"
                >
                  <div className="w-12 h-12 rounded-xl bg-green-500/20 flex items-center justify-center group-hover:bg-green-500 transition-colors">
                    <MessageCircle className="w-5 h-5 text-green-500 group-hover:text-white" />
                  </div>
                  <div>
                    <div className="text-white/50 text-sm">וואטסאפ</div>
                    <div className="text-white font-medium">שיחה מהירה</div>
                  </div>
                </a>
              </div>
            </div>

            {/* Trust Badge */}
            <div className="bg-gradient-to-l from-[#C9A962]/20 to-[#C9A962]/10 rounded-2xl p-6 border border-[#C9A962]/20">
              <p className="text-white/80 text-lg leading-relaxed">
                "פגישת ההיכרות היא <span className="text-[#C9A962] font-semibold">ללא עלות וללא התחייבות</span>. 
                בואו נדבר, נבין אם יש התאמה, ואז נקבל החלטה יחד."
              </p>
              <div className="mt-4 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#722F37] flex items-center justify-center text-white font-bold">
                  א
                </div>
                <div>
                  <div className="text-white font-medium">אלונה ממן</div>
                  <div className="text-white/50 text-sm">מנצחת ומובילה מוזיקלית</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}