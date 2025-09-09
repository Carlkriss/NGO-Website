"use client";
import { motion } from "framer-motion";
import { CheckCircle } from "lucide-react";
import Container from "@/app/components/Container";

export default function HowToHelpSection() {
  const donationMethods = [
    { icon: "💰", title: "Financial Support", desc: "Direct monetary contributions" },
    { icon: "🍚", title: "Food Donations", desc: "Nutritious meals and supplies" },
    { icon: "🧼", title: "Hygiene Supplies", desc: "Soap, sanitizers, health products" },
    { icon: "👕", title: "Clothing & Items", desc: "Essential clothing and materials" }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900 text-white">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-orange-400 to-pink-400">
            Ways to Support Us
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {donationMethods.map((method, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10, scale: 1.05 }}
              className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20 hover:border-orange-400/50 transition-all duration-300"
            >
              <div className="text-4xl mb-4">{method.icon}</div>
              <div className="flex items-center gap-2 mb-2">
                <CheckCircle className="w-5 h-5 text-green-400" />
                <h3 className="font-semibold text-lg">{method.title}</h3>
              </div>
              <p className="text-gray-300 text-sm">{method.desc}</p>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}