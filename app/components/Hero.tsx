"use client";
import { motion, useScroll, useTransform } from "framer-motion";
import { Heart, ArrowRight, Users, HandHeart } from "lucide-react";
import Container from "@/app/components/Container";
import Image from "next/image";
import { useRef } from "react";

export default function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [1, 0.9, 0.7]);

  return (
    <section
      ref={ref}
      className="relative min-h-[70vh] md:min-h-[80vh] lg:min-h-[85vh] flex items-center justify-center overflow-hidden py-16 md:py-20 lg:py-24"
    >
      {/* Background Image with transparent black overlay */}
      <div className="absolute inset-0">
        <Image
          src="/background.jpg"
          alt="Community outreach background"
          fill
          className="object-cover brightness-50"
          priority
        />
        {/* Elegant black overlay for readability */}
        <div className="absolute inset-0 bg-black/55 md:bg-black/50"></div>
      </div>

      <Container>
        <div className="relative z-10 text-center text-white max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            {/* Main Heading with Strong Contrast */}
            <motion.h1
              className="text-4xl sm:text-5xl md:text-6xl lg:text-6xl font-bold mb-6 md:mb-8 leading-tight"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
            >
              <span className="text-white">Helping</span>{" "}
              <span className="text-yellow-400">People,</span>
              <br />
              <span className="text-white">Changing</span>{" "}
              <span className="text-yellow-400">Lives</span>
            </motion.h1>
            
            {/* Enhanced Description with Solid Background */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="mb-10 md:mb-12"
            >
              <div className="bg-white/90 backdrop-blur-sm rounded-xl md:rounded-2xl p-6 md:p-8 border border-white/30 mx-auto max-w-3xl md:max-w-4xl shadow-lg">
                <p className="text-base sm:text-lg md:text-xl leading-relaxed text-gray-800 font-normal">
                  We empower communities across Nigeria through{" "}
                  <span className="text-brand font-semibold">hygiene education</span>,{" "}
                  <span className="text-brand font-semibold">women's support programs</span>, 
                  and sustainable development initiatives that create lasting positive change.
                </p>
              </div>
            </motion.div>

            {/* Call-to-Action Buttons Moved Up */}
            <motion.div
              className="flex flex-col sm:flex-row gap-4 sm:gap-5 justify-center items-center mb-12 md:mb-16"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.8 }}
            >
              <motion.a
                href="/donate"
                whileHover={{ scale: 1.05, y: -3 }}
                whileTap={{ scale: 0.95 }}
                className="group bg-gradient-to-r from-yellow-400 to-orange-500 text-gray-900 px-8 md:px-10 py-3 rounded-full font-bold text-base md:text-lg shadow-xl md:shadow-2xl hover:shadow-3xl transition-all duration-300 flex items-center gap-2 md:gap-3"
              >
                <Heart className="w-5 h-5 md:w-6 md:h-6 text-red-600" />
                Help Now
                <ArrowRight className="w-5 h-5 md:w-6 md:h-6 group-hover:translate-x-2 transition-transform duration-300" />
              </motion.a>
              
              <motion.a
                href="/what-we-do"
                whileHover={{ scale: 1.05, y: -3 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white/90 text-gray-900 border border-white/70 px-8 md:px-10 py-3 rounded-full font-bold text-base md:text-lg hover:bg-white transition-all duration-300 flex items-center gap-2 md:gap-3 shadow-lg md:shadow-xl"
              >
                <Users className="w-5 h-5 md:w-6 md:h-6" />
                Our Impact
              </motion.a>
            </motion.div>

            {/* Simplified Statistics */}
            {/* <motion.div
              className="grid grid-cols-2 md:grid-cols-4 gap-5 md:gap-6 max-w-5xl mx-auto"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.8 }}
            >
              {[
                { number: '15,000+', label: 'Lives Touched' },
                { number: '50+', label: 'Communities' },
                { number: '500+', label: 'Volunteers' },
                { number: '7', label: 'Years Serving' }
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  className="text-center bg-brand/60 backdrop-blur-sm rounded-lg md:rounded-xl p-5 md:p-6 border border-white/20"
                  whileHover={{ scale: 1.05, y: -5 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-yellow-400 mb-1.5 md:mb-2">
                    {stat.number}
                  </div>
                  <div className="text-xs sm:text-sm md:text-base text-white font-medium">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </motion.div> */}
          </motion.div>
        </div>
      </Container>

      {/* Floating Elements */}
      <motion.div
        animate={{ 
          y: [0, -20, 0],
          rotate: [0, 5, -5, 0],
          scale: [1, 1.1, 1]
        }}
        transition={{ duration: 6, repeat: Infinity }}
        className="absolute top-16 left-6 w-14 h-14 md:w-16 md:h-16 bg-yellow-400/20 rounded-full backdrop-blur-sm flex items-center justify-center"
      >
        <HandHeart className="w-5 h-5 md:w-6 md:h-6 text-yellow-300" />
      </motion.div>
      <motion.div
        animate={{ 
          y: [0, 20, 0],
          rotate: [0, -5, 5, 0],
          scale: [1, 1.1, 1]
        }}
        transition={{ duration: 4, repeat: Infinity }}
        className="absolute bottom-16 right-6 w-12 h-12 md:w-14 md:h-14 bg-white/20 rounded-full backdrop-blur-sm flex items-center justify-center"
      >
        <Heart className="w-4 h-4 md:w-5 md:h-5 text-white" />
      </motion.div>
    </section>
  );
}
