'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Users, Heart, Target, Award, Calendar, Mail, Phone, MapPin } from 'lucide-react';
import Container from '../components/Container';
import SectionHeading from '../components/SectionHeading';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import founderImg from '@/assets/founder.jpg';

export default function WhoWeArePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
      <Navbar />
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-r from-blue-950 via-blue-900 to-blue-950 text-white">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h1 className="text-5xl md:text-7xl font-bold mb-6">
              Who <span className="text-yellow-300">We Are</span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto leading-relaxed">
              FissieE J Helping Hands Foundation - Empowering communities through compassion, 
              care, and sustainable development initiatives across Nigeria.
            </p>
          </motion.div>
        </Container>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-white">
        <Container>
          <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="bg-gradient-to-br from-blue-950 to-blue-900 p-8 rounded-2xl text-white relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full transform translate-x-16 -translate-y-16"></div>
              <Target className="w-12 h-12 mb-6 text-yellow-300" />
              <h3 className="text-3xl font-bold mb-6">Our Mission</h3>
              <p className="text-lg leading-relaxed">
                To improve the lives of underprivileged communities by providing hygiene and sanitation awareness, 
                supporting women, widows, mothers, and children through sustainable programs that create lasting impact.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="bg-gradient-to-br from-blue-900 to-blue-800 p-8 rounded-2xl text-white relative overflow-hidden"
            >
              <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/10 rounded-full transform -translate-x-16 translate-y-16"></div>
              <Heart className="w-12 h-12 mb-6 text-pink-300" />
              <h3 className="text-3xl font-bold mb-6">Our Vision</h3>
              <p className="text-lg leading-relaxed">
                A world where every family has access to basic hygiene, sanitation, and the support they need 
                to live with dignity, health, and hope for a better future.
              </p>
            </motion.div>
          </div>
        </Container>
      </section>

      {/* Our Story */}
      <section className="py-20">
        <Container>
          <SectionHeading 
            title="Our Story"
            subtitle="Founded with a heart for service and a vision for change"
          />
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="bg-white rounded-2xl shadow-lg p-8 md:p-12"
            >
              <p className="text-lg text-gray-700 leading-relaxed mb-6">
                FissieE J Helping Hands Foundation was born from a deep commitment to addressing the pressing 
                needs of Nigeria's most vulnerable communities. Founded by passionate individuals who witnessed 
                firsthand the challenges faced by women, widows, mothers, and children in accessing basic hygiene 
                and sanitation resources.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed mb-6">
                Our journey began with a simple belief: that every person deserves access to clean water, 
                proper sanitation, and the knowledge to maintain good hygiene. What started as small community 
                initiatives has grown into a comprehensive foundation that serves multiple states across Nigeria.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed">
                Today, we continue to expand our reach and impact, working hand-in-hand with local communities, 
                volunteers, and partners to create sustainable change that transforms lives and builds stronger, 
                healthier communities for generations to come.
              </p>
            </motion.div>
          </div>
        </Container>
      </section>

      {/* Our Values */}
      <section className="py-20 bg-white">
        <Container>
          <SectionHeading 
            title="Our Core Values"
            subtitle="The principles that guide everything we do"
          />
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mt-12">
            {[
              {
                icon: Heart,
                title: 'Compassion',
                description: 'We approach every situation with empathy and understanding, treating each person with dignity and respect.'
              },
              {
                icon: Users,
                title: 'Community',
                description: 'We believe in the power of community collaboration and work together to create lasting positive change.'
              },
              {
                icon: Award,
                title: 'Excellence',
                description: 'We strive for the highest standards in all our programs and maintain transparency in our operations.'
              },
              {
                icon: Target,
                title: 'Impact',
                description: 'We focus on sustainable solutions that create measurable, long-term improvements in communities.'
              }
            ].map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center p-6 rounded-xl bg-gradient-to-br from-blue-50 to-blue-100 hover:shadow-lg transition-shadow"
              >
                <value.icon className="w-12 h-12 text-blue-950 mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-3 text-gray-800">{value.title}</h3>
                <p className="text-gray-600">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>



      {/* Our Team Leadership */}
      <section className="py-20">
        <Container>
          <SectionHeading 
            title="Our Leadership Team"
            subtitle="Meet the dedicated individuals driving our mission forward"
          />
          <div className="space-y-16 mt-12 max-w-8xl mx-auto">
            {[
              {
                name: 'Olufisola Junaid',
                role: 'Founder & Executive Director',
                image: founderImg,
                description: 'Olatofowomo Olufisola Junaid, popularly known and Fissie-J, is a dedicated humanitarian and Founder of the FissieE-J Helping Hands Foundation , bringing her passion, experience, and commitment to community development into every decision she makes. Known for her hardworking nature and exceptional leadership qualities, she has built a reputation as someone who is deeply invested in making a positive difference in the lives of others. Her calm yet strong presence on the board reflects her integrity, empathy, and unwavering focus on impact. As a well-traveled philanthropist, Olatofowomo Olufisola Junaid has engaged with diverse cultures and communities, gaining valuable insight into global social issues. Her exposure to different environments strengthens her ability to design meaningful interventions and support initiatives that uplift vulnerable groups. She uses her international experience, compassion, and professional excellence to guide the organization’s mission and ensure its projects bring real, lasting change'
              },
              {
                name: 'Mohammed Ripiada Faridah',
                role: 'Head of Operations',
                image: '/18.png',
                description: 'Ripiada Faridah is the Head of Operations at FissieE-J Helping Hands Foundation, where she has provided strategic and operational leadership for over three years. She ensures the Foundation’s programs are delivered efficiently, ethically, and with measurable impact, strengthening service delivery to vulnerable and underserved communities. During her tenure, Ripiada has successfully led and coordinated multiple community outreaches, overseeing planning, execution, and stakeholder engagement with a strong emphasis on accountability and results. Her background in Governance, Risk, and Compliance (GRC) has been instrumental in establishing transparent systems, managing organizational risk, and reinforcing donor confidence through sound governance and sustainable operational practices. Beyond the Foundation, Ripiada is the Founder of AfricaFirstDaughter, an initiative focused on digital safety education for children, and an experienced human rights advocate supporting marginalized individuals with limited access to justice. Driven by a deep commitment to child education and social equity, she brings integrity, structure, and compassion to her leadership—positioning organizations she serves for excellence, credibility, and lasting social impact.'
              }
            ].map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`flex flex-col ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-8 items-center bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow p-8`}
              >
                <div className="relative w-full lg:w-2/5 h-80 lg:h-96 flex-shrink-0">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="object-cover rounded-xl"
                  />
                </div>
                <div className="flex-1">
                  <h3 className="text-3xl font-bold text-gray-900 mb-2">{member.name}</h3>
                  <p className="text-xl text-blue-950 font-semibold mb-6">{member.role}</p>
                  <p className="text-gray-700 leading-relaxed text-lg">{member.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>



      {/* Contact Information */}
      <section className="py-20 bg-gradient-to-br from-gray-900 via-blue-950 to-blue-900 text-white">
        <Container>
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Get in Touch</h2>
            <p className="text-xl max-w-2xl mx-auto text-gray-200">
              Want to learn more about our work or get involved? We'd love to hear from you.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center"
            >
              <Mail className="w-12 h-12 text-yellow-300 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Email Us</h3>
              <p className="text-gray-300">info@fissieehelping.org</p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-center"
            >
              <Phone className="w-12 h-12 text-yellow-300 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Call Us</h3>
              <p className="text-gray-300">+234 802 316 5665</p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-center"
            >
              <MapPin className="w-12 h-12 text-yellow-300 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Visit Us</h3>
              <p className="text-gray-300">Abuja, Nigeria</p>
            </motion.div>
          </div>
        </Container>
      </section>

      <Footer />
    </div>
  );
}
