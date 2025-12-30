"use client";
import { motion } from "framer-motion";
import { Heart, Phone, ArrowRight } from "lucide-react";
import Container from "@/app/components/Container";
import Image from "next/image";

export default function CallToActionSection() {
  return (
    <section className="py-16 md:py-20 bg-blue-950 relative overflow-hidden">
      <div className="absolute inset-0">
        <motion.div
          animate={{
            background: [
              "radial-gradient(circle at 0% 0%, rgba(255,255,255,0.03) 0%, transparent 50%)",
              "radial-gradient(circle at 100% 100%, rgba(255,255,255,0.03) 0%, transparent 50%)",
            ]
          }}
          transition={{ duration: 4, repeat: Infinity, repeatType: "reverse" }}
          className="absolute inset-0"
        />
      </div>
      
      <Container>
        <div className="relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center"
          >
            {/* Left: Image */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative h-full min-h-[500px] rounded-2xl overflow-hidden shadow-2xl"
            >
              <Image
                src="/7.jpg"
                alt="Community outreach"
                fill
                className="object-cover"
              />
            </motion.div>

            {/* Right: Content */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-stone-100"
            >
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight leading-tight mb-4 md:mb-6 text-white">
                Join us in making a difference!
              </h2>
              <p className="text-stone-200 text-base md:text-lg mb-8">
                Your support helps us reach more communities with education,
                empowerment and sustainable programs.
              </p>
              
              <div className="bg-white/5 backdrop-blur-md rounded-2xl p-6 md:p-8 mb-8 border border-white/10 shadow-[0_10px_30px_rgba(0,0,0,0.15)]">
                <h3 className="text-xl md:text-2xl font-semibold mb-5 text-white">Contact Information</h3>
                <div className="grid gap-4 text-left">
                  <motion.a
                    href="tel:+2348023165665"
                    whileHover={{ y: -2 }}
                    className="flex items-center gap-3 rounded-lg p-3 hover:bg-white/5 transition-colors"
                    aria-label="Primary Contact +234 703 686 9240 "
                  >
                    <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-white/10 ring-1 ring-white/20">
                      <Phone className="w-5 h-5 text-stone-100" />
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-stone-200">Primary Contact</p>
                      <p className="text-base text-white"> +234 703 686 9240 </p>
                    </div>
                  </motion.a>
                  
                  <motion.a
                    href="tel:+2347036869240"
                    whileHover={{ y: -2 }}
                    className="flex items-center gap-3 rounded-lg p-3 hover:bg-white/5 transition-colors"
                    aria-label="Alternative Contact +234 802 316 5665"
                  >
                    <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-white/10 ring-1 ring-white/20">
                      <Phone className="w-5 h-5 text-stone-100" />
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-stone-200">Alternative Contact</p>
                      <p className="text-base text-white">+234 802 316 5665</p>
                    </div>
                  </motion.a>
                </div>

                <div className="mt-5 md:mt-6 rounded-xl p-5 bg-white/5 ring-1 ring-white/10">
                  <p className="text-sm font-semibold mb-2 text-white">Bank Details</p>
                  <div className="text-sm md:text-base text-stone-200">
                    <p>
                      Account: <span className="font-mono tracking-wide text-white">0854640729</span>
                    </p>
                    <p>Bank: GT Bank</p>
                    <p>Name: FISSIEE-J HELPING HANDS FOUNDATION</p>
                  </div>
                </div>
              </div>

              <motion.a
                href="/donate"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center gap-2 md:gap-3 bg-stone-200 text-blue-950 px-8 md:px-10 py-3 rounded-full text-base md:text-lg font-semibold shadow-xl hover:shadow-2xl hover:bg-white transition-all duration-300"
              >
                <Heart className="w-5 h-5 md:w-6 md:h-6 text-red-600" />
                Support Our Mission Today
                <ArrowRight className="w-5 h-5 md:w-6 md:h-6" />
              </motion.a>
            </motion.div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
