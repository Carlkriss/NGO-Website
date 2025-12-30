"use client";
import { motion } from "framer-motion";
import Container from "@/app/components/Container";
import { ArrowRight, Users, Heart, Target } from "lucide-react";
import Image from "next/image";

export default function AboutSection() {
  const stats = [
    { icon: Users, value: "1,000+", label: "Lives Impacted" },
    { icon: Heart, value: "2+", label: "Years Active" },
    { icon: Target, value: "10+", label: "Communities" },
  ];

  return (
    <section className="py-12 md:py-16 bg-stone-200 relative">
      {/* Subtle pattern overlay */}
      <div className="absolute inset-0 opacity-30" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(0,0,0,0.05) 1px, transparent 0)', backgroundSize: '24px 24px' }}></div>
      
      <Container>
        <div className="relative z-10">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-10"
          >
            <span className="inline-block px-5 py-2 bg-blue-900 text-white text-base font-medium rounded-full mb-5">
              About Us
            </span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-4">
              Restoring Dignity, <span className="text-blue-900">Inspiring Hope.</span>
            </h2>
            <p className="text-gray-600 text-lg md:text-xl max-w-4xl mx-auto">
              A grassroots NGO committed to transforming lives across Nigeria
            </p>
          </motion.div>

          {/* Merged Content Card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="bg-white rounded-2xl p-8 md:p-10 lg:p-12 shadow-sm"
          >
            <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
              {/* Left: Mission & Vision Content */}
              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
                  Restoring Dignity,<br />
                  Inspiring Hope.
                </h3>
                <p className="text-gray-600 text-base md:text-lg leading-relaxed mb-4">
                  FisseE-J Helping Hands Foundation is a grassroots NGO committed to restoring dignity and hope for single mothers, widows, and orphans. Our work focuses on education, basic needs, hygiene, and welfare, driven by a long-standing passion to support the less privileged.
                </p>
                <p className="text-gray-600 text-base md:text-lg leading-relaxed mb-6">
                  Though the mission has been active for over a decade, we were fully registered in 2023 and have been serving communities consistently for 2+ years.
                </p>

                <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-3">Our Impact So Far</h3>
                <p className="text-gray-600 text-base md:text-lg leading-relaxed mb-6">
                  We've impacted over 1,000 lives through hygiene awareness campaigns in IDP camps, rural areas, and government schools, plus food and essential supplies for orphanages.
                </p>

                <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-3">Looking Ahead</h3>
                <p className="text-gray-600 text-base md:text-lg leading-relaxed">
                  We aim to expand hygiene education across all ages, partner with companies and schools to reach more people, help clean up slums and underserved communities, and support children with school fees—working to stay at the forefront of humanitarian action across Africa.
                </p>
              </div>

              {/* Right: Image */}
              <div className="relative h-[400px] lg:h-auto rounded-xl overflow-hidden">
                <Image
                  src="/2.jpg"
                  alt="Community outreach"
                  fill
                  className="object-cover"
                />
              </div>
            </div>

            {/* Stats Row */}
            <div className="grid grid-cols-3 gap-4 pt-8 mt-8 border-t border-gray-100">
              {stats.map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: 0.2 + index * 0.1 }}
                    className="text-center"
                  >
                    <Icon className="w-6 h-6 text-blue-700 mx-auto mb-2" />
                    <div className="text-3xl md:text-4xl font-bold text-gray-900">{stat.value}</div>
                    <div className="text-sm md:text-base text-gray-500">{stat.label}</div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-center mt-8"
          >
            <a 
              href="/who-we-are" 
              className="inline-flex items-center gap-3 bg-blue-900 text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-blue-800 transition-colors group"
            >
              Learn more about our story
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
