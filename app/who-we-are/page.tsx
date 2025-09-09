'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Users, Heart, Target, Award, Calendar, Mail, Phone, MapPin } from 'lucide-react';
import Container from '../components/Container';
import SectionHeading from '../components/SectionHeading';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export default function WhoWeArePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
      <Navbar />
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-r from-brand via-brand-light to-brand text-white">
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
              className="bg-gradient-to-br from-blue-600 to-purple-700 p-8 rounded-2xl text-white relative overflow-hidden"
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
              className="bg-gradient-to-br from-green-600 to-teal-700 p-8 rounded-2xl text-white relative overflow-hidden"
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
                className="text-center p-6 rounded-xl bg-gradient-to-br from-blue-50 to-green-50 hover:shadow-lg transition-shadow"
              >
                <value.icon className="w-12 h-12 text-brand mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-3 text-gray-800">{value.title}</h3>
                <p className="text-gray-600">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      {/* Impact Statistics */}
      <section className="py-20 bg-gradient-to-r from-brand via-brand-light to-brand text-white">
        <Container>
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Our Impact by Numbers</h2>
            <p className="text-xl text-gray-200 max-w-3xl mx-auto">Measuring the difference we've made together</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-12">
            {[
              { number: '15,000+', label: 'Lives Touched' },
              { number: '50+', label: 'Communities Served' },
              { number: '500+', label: 'Active Volunteers' },
              { number: '100+', label: 'Programs Completed' }
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-4xl md:text-5xl font-bold text-yellow-300 mb-2">{stat.number}</div>
                <div className="text-lg text-gray-200">{stat.label}</div>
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
          <div className="grid md:grid-cols-3 gap-8 mt-12 max-w-4xl mx-auto">
            {[
              {
                name: 'Fissie E. Johnson',
                role: 'Founder & Executive Director',
                image: '/testimonial (1).jpg',
                description: 'Passionate about community development with over 15 years of experience in nonprofit leadership.'
              },
              {
                name: 'Dr. Amina Hassan',
                role: 'Program Director',
                image: '/testimonial (7).jpg',
                description: 'Public health expert specializing in community hygiene and sanitation programs across Nigeria.'
              },
              {
                name: 'Ibrahim Musa',
                role: 'Operations Manager',
                image: '/testimonial (8).jpg',
                description: 'Logistics and operations specialist ensuring efficient program delivery in rural communities.'
              }
            ].map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow"
              >
                <div className="relative h-64">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-800 mb-1">{member.name}</h3>
                  <p className="text-brand font-medium mb-3">{member.role}</p>
                  <p className="text-gray-600">{member.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      {/* Timeline */}
      <section className="py-20 bg-white">
        <Container>
          <SectionHeading 
            title="Our Journey"
            subtitle="Key milestones in our mission to serve communities"
          />
          <div className="max-w-4xl mx-auto mt-12">
            <div className="space-y-8">
              {[
                {
                  year: '2018',
                  title: 'Foundation Established',
                  description: 'FissieE J Helping Hands Foundation was officially registered to serve underprivileged communities in Nigeria.'
                },
                {
                  year: '2019',
                  title: 'First Major Program Launch',
                  description: 'Launched our flagship hygiene awareness program, reaching over 1,000 families in Kano State.'
                },
                {
                  year: '2020',
                  title: 'COVID-19 Emergency Response',
                  description: 'Pivoted to provide emergency hygiene supplies and health education during the pandemic.'
                },
                {
                  year: '2021',
                  title: 'Expansion to Multiple States',
                  description: 'Extended our reach to serve communities across 5 states in Northern Nigeria.'
                },
                {
                  year: '2022',
                  title: 'Volunteer Network Growth',
                  description: 'Established a network of 500+ trained volunteers across our program areas.'
                },
                {
                  year: '2023',
                  title: 'Partnership Development',
                  description: 'Formed strategic partnerships with local governments and international organizations.'
                },
                {
                  year: '2024',
                  title: 'Digital Transformation',
                  description: 'Launched digital platforms to better serve communities and track our impact.'
                }
              ].map((milestone, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="flex gap-6"
                >
                  <div className="flex flex-col items-center">
                    <div className="w-4 h-4 bg-brand rounded-full"></div>
                    {index < 6 && <div className="w-0.5 h-16 bg-brand/30 mt-2"></div>}
                  </div>
                  <div className="flex-1 pb-8">
                    <div className="flex items-center gap-4 mb-2">
                      <Calendar className="w-5 h-5 text-brand" />
                      <span className="text-brand font-semibold text-lg">{milestone.year}</span>
                    </div>
                    <h3 className="text-xl font-semibold text-gray-800 mb-2">{milestone.title}</h3>
                    <p className="text-gray-600">{milestone.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* Contact Information */}
      <section className="py-20 bg-gradient-to-br from-gray-900 via-brand-dark to-brand text-white">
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
              <p className="text-gray-300">Kano, Nigeria</p>
            </motion.div>
          </div>
        </Container>
      </section>

      <Footer />
    </div>
  );
}
