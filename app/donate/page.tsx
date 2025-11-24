'use client';

import { motion } from 'framer-motion';
import { Heart, CreditCard, Gift, ArrowRight, CheckCircle } from 'lucide-react';
import Container from '../components/Container';
import SectionHeading from '../components/SectionHeading';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export default function DonatePage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-green-700 to-green-900 text-white">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="text-5xl md:text-7xl font-bold mb-6">
              Make a <span className="text-yellow-400">Difference</span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 leading-relaxed text-gray-100">
              Your contribution helps us provide essential hygiene education, support widows, 
              and empower communities across Nigeria. Every donation counts.
            </p>
          </motion.div>
        </Container>
      </section>

      {/* Donation Options */}
      <section className="py-20">
        <Container>
          <div className="grid md:grid-cols-3 gap-8">
            {/* Bank Transfer */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100"
            >
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-6 mx-auto">
                <CreditCard className="w-8 h-8 text-green-700" />
              </div>
              <h3 className="text-2xl font-bold text-center mb-4">Bank Transfer</h3>
              <div className="space-y-4 text-center">
                <p className="text-gray-600">Direct transfer to our bank account:</p>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="font-bold text-gray-800">FissieE-J Helping Hands</p>
                  <p className="text-lg font-mono text-green-700 my-2">1234567890</p>
                  <p className="text-sm text-gray-500">Zenith Bank</p>
                </div>
                <p className="text-sm text-gray-500">Please use your name as reference</p>
              </div>
            </motion.div>

            {/* Online Payment */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="bg-white p-8 rounded-2xl shadow-lg border-2 border-green-600 relative transform md:-translate-y-4"
            >
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-green-600 text-white px-4 py-1 rounded-full text-sm font-bold">
                Most Popular
              </div>
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-6 mx-auto">
                <Heart className="w-8 h-8 text-green-700" />
              </div>
              <h3 className="text-2xl font-bold text-center mb-4">Online Donation</h3>
              <p className="text-gray-600 text-center mb-6">Secure payment via Paystack/Flutterwave</p>
              <button className="w-full bg-green-700 text-white py-3 rounded-full font-bold hover:bg-green-800 transition-colors shadow-md hover:shadow-lg">
                Donate Now
              </button>
              <div className="mt-6 space-y-2">
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <CheckCircle className="w-4 h-4 text-green-600" />
                  <span>Secure Transaction</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <CheckCircle className="w-4 h-4 text-green-600" />
                  <span>Instant Receipt</span>
                </div>
              </div>
            </motion.div>

            {/* Material Support */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100"
            >
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-6 mx-auto">
                <Gift className="w-8 h-8 text-green-700" />
              </div>
              <h3 className="text-2xl font-bold text-center mb-4">Material Support</h3>
              <p className="text-gray-600 text-center mb-6">
                Donate items like hygiene kits, food supplies, or educational materials.
              </p>
              <a 
                href="/contact" 
                className="block w-full text-center border-2 border-green-700 text-green-700 py-3 rounded-full font-bold hover:bg-green-50 transition-colors"
              >
                Contact Us
              </a>
            </motion.div>
          </div>
        </Container>
      </section>

      {/* Impact Section */}
      <section className="py-20 bg-white">
        <Container>
          <SectionHeading 
            title="How Your Donation Helps"
            subtitle="Transparency in every contribution"
          />
          <div className="grid md:grid-cols-2 gap-12 mt-12 items-center">
            <div className="space-y-6">
              {[
                {
                  title: "Hygiene Education",
                  desc: "Funding workshops and awareness campaigns in rural communities."
                },
                {
                  title: "Women Empowerment",
                  desc: "Supporting widows and single mothers with skills and resources."
                },
                {
                  title: "Child Welfare",
                  desc: "Providing basic needs and educational support for orphans."
                },
                {
                  title: "Community Development",
                  desc: "Clean water projects and sanitation facility improvements."
                }
              ].map((item, index) => (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex gap-4"
                >
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <CheckCircle className="w-6 h-6 text-green-700" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-gray-800">{item.title}</h4>
                    <p className="text-gray-600">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
            <div className="relative h-[400px] bg-gray-100 rounded-2xl overflow-hidden">
              {/* Placeholder for an image showing impact */}
              <div className="absolute inset-0 bg-gradient-to-br from-green-100 to-blue-100 flex items-center justify-center">
                <p className="text-gray-500 font-medium">Impact Image</p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <Footer />
    </div>
  );
}
