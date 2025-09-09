"use client";
import { motion } from "framer-motion";
import { Heart, Phone, ArrowRight } from "lucide-react";
import Container from "@/app/components/Container";

export default function CallToActionSection() {
  return (
    <section className="py-16 md:py-20 bg-gradient-to-r from-orange-400 via-rose-500 to-pink-600 text-white relative overflow-hidden">
      <div className="absolute inset-0">
        <motion.div
          animate={{
            background: [
              "radial-gradient(circle at 0% 0%, rgba(255,255,255,0.1) 0%, transparent 50%)",
              "radial-gradient(circle at 100% 100%, rgba(255,255,255,0.1) 0%, transparent 50%)",
            ]
          }}
          transition={{ duration: 4, repeat: Infinity, repeatType: "reverse" }}
          className="absolute inset-0"
        />
      </div>
      
      <Container>
        <div className="relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto"
          >
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight leading-tight mb-4 md:mb-6">
              Join us in making a difference!
            </h2>
            <p className="max-w-2xl mx-auto text-white/90 text-base md:text-lg mb-8">
              Your support helps us reach more communities with education,
              empowerment and sustainable programs.
            </p>
            
            <div className="mx-auto max-w-3xl bg-white/10 backdrop-blur-md rounded-2xl p-6 md:p-8 mb-8 border border-white/20 shadow-[0_10px_30px_rgba(0,0,0,0.15)]">
              <h3 className="text-xl md:text-2xl font-semibold mb-5">Contact Information</h3>
              <div className="grid gap-4 md:grid-cols-2 text-left">
                <motion.a
                  href="tel:+2348023165665"
                  whileHover={{ y: -2 }}
                  className="flex items-center gap-3 rounded-lg p-3 hover:bg-white/10 transition-colors"
                  aria-label="Primary Contact +234 802 316 5665"
                >
                  <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-white/10 ring-1 ring-white/20">
                    <Phone className="w-5 h-5" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold">Primary Contact</p>
                    <p className="text-base">+234 802 316 5665</p>
                  </div>
                </motion.a>
                
                <motion.a
                  href="tel:+2347036869240"
                  whileHover={{ y: -2 }}
                  className="flex items-center gap-3 rounded-lg p-3 hover:bg-white/10 transition-colors"
                  aria-label="Alternative Contact +234 703 686 9240"
                >
                  <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-white/10 ring-1 ring-white/20">
                    <Phone className="w-5 h-5" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold">Alternative Contact</p>
                    <p className="text-base">+234 703 686 9240</p>
                  </div>
                </motion.a>
              </div>

              <div className="mt-5 md:mt-6 rounded-xl p-5 bg-white/10 ring-1 ring-white/10">
                <p className="text-sm font-semibold mb-2">Bank Details</p>
                <div className="text-sm md:text-base text-white/90">
                  <p>
                    Account: <span className="font-mono tracking-wide">0223397694</span>
                  </p>
                  <p>Bank: GT Bank</p>
                  <p>Name: Irresistible FissieE J Concept</p>
                </div>
              </div>
            </div>

            <motion.a
              href="/donate"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center gap-2 md:gap-3 bg-white text-gray-900 px-8 md:px-10 py-3 rounded-full text-base md:text-lg font-semibold shadow-xl hover:shadow-2xl transition-all duration-300"
            >
              <Heart className="w-5 h-5 md:w-6 md:h-6 text-red-500" />
              Support Our Mission Today
              <ArrowRight className="w-5 h-5 md:w-6 md:h-6" />
            </motion.a>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
