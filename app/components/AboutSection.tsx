"use client";
import { motion } from "framer-motion";
import Container from "@/app/components/Container";
import { ArrowRight } from "lucide-react";

export default function AboutSection() {
  return (
    <section className="py-16 md:py-24 bg-white overflow-hidden">
      <Container>
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="relative">
                {/* Decorative element */}
                <div className="absolute -top-4 -left-4 w-20 h-20 bg-yellow-100 rounded-full -z-10"></div>
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6 leading-tight">
                  Restoring Dignity, <br/>
                  <span className="text-green-700">Inspiring Hope.</span>
                </h2>
            </div>
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              FisseE-J Helping Hands Foundation is a grassroots NGO committed to restoring dignity and hope for single mothers, widows, and orphans. Our work focuses on education, basic needs, hygiene, and welfare, driven by a long-standing passion to support the less privileged.
            </p>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              Though the mission has been active for over a decade, we were fully registered in 2023 and have been serving communities consistently for 2+ years.
            </p>
            
            <a href="/who-we-are" className="inline-flex items-center text-green-700 font-semibold hover:text-green-800 transition-colors group">
              Learn more about our story
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="bg-green-50 p-8 md:p-10 rounded-2xl border border-green-100 relative overflow-hidden"
          >
             {/* Background pattern or decoration */}
             <div className="absolute top-0 right-0 w-32 h-32 bg-green-100 rounded-bl-full -mr-10 -mt-10 opacity-50"></div>
             <div className="absolute bottom-0 left-0 w-24 h-24 bg-yellow-100 rounded-tr-full -ml-8 -mb-8 opacity-50"></div>

            <h3 className="text-xl font-bold text-gray-900 mb-4 relative z-10">Our Impact So Far</h3>
            <p className="text-gray-700 mb-6 relative z-10">
              We’ve impacted over 1,000 lives through hygiene awareness campaigns in IDP camps, rural areas, and government schools, plus food and essential supplies for orphanages.
            </p>
            
            <h3 className="text-xl font-bold text-gray-900 mb-4 relative z-10">Looking Ahead</h3>
            <p className="text-gray-700 relative z-10">
              We aim to expand hygiene education across all ages, partner with companies and schools to reach more people, help clean up slums and underserved communities, and support children with school fees—working to stay at the forefront of humanitarian action across Africa.
            </p>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
