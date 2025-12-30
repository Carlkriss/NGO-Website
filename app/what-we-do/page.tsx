'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Droplets, Users, Heart, GraduationCap, Building, HandHeart, Target, MapPin, Calendar, CheckCircle } from 'lucide-react';
import Container from '../components/Container';
import SectionHeading from '../components/SectionHeading';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export default function WhatWeDoPage() {
  const [selectedProgram, setSelectedProgram] = useState(0);

  const programs = [
    {
      id: 0,
      title: 'Hygiene & Sanitation Awareness',
      icon: Droplets,
      description: 'Comprehensive hygiene education programs that teach proper sanitation practices, handwashing techniques, and disease prevention methods to communities across Nigeria.',
      image: '/12.png',
      beneficiaries: '300+',
      impact: 'Reduced waterborne diseases by 60% in program areas',
      activities: [
        'Community workshops on proper hygiene practices',
        'Distribution of hygiene kits and supplies',
        'Training local health champions',
        'School-based hygiene education programs'
      ]
    },
    {
      id: 1,
      title: 'Women & Widows Support',
      icon: Heart,
      description: 'Empowerment programs specifically designed to support women and widows through skills training, micro-finance opportunities, and essential resource provision.',
      image: '/13.jpeg',
      beneficiaries: '50+',
      impact: 'Improved economic independence for 75% of participants',
      activities: [
        'Skills training and capacity building',
        'Psychosocial support services',
        'Emergency relief assistance'
      ]
    },
    {
      id: 2,
      title: 'Children & Youth Development',
      icon: GraduationCap,
      description: 'Educational and developmental programs focused on children and youth, providing them with essential life skills, health education, and opportunities for growth.',
      image: '/16.png',
      beneficiaries: '500+',
      impact: 'Improved school attendance by 40% in target areas',
      activities: [
        'After-school educational programs',
        'Health and nutrition education',
        'Mentorship and leadership training',
        'Recreational and sports activities'
      ]
    },
    {
      id: 3,
      title: 'Community Health Initiatives',
      icon: Users,
      description: 'Mobile health services and community-based health programs that bring essential medical care and health education to underserved rural communities.',
      image: '/15.png',
      impact: 'Provided healthcare access to remote areas for the first time',
      activities: [
        'Mobile health clinics',
        'Community health worker training',
        'Maternal and child health programs',
        'Disease prevention campaigns'
      ]
    },
    {
      id: 4,
      title: 'Emergency Relief & Support',
      icon: HandHeart,
      description: 'Supporting families in crisis by covering emergency hospital bills and school fees for children who would otherwise be unable to continue their education.',
      image: '/testimonial (10).jpg',
      impact: 'Provided critical support during 15+ emergency situations',
      activities: [
        'Emergency hospital bill assistance',
        'School fees and educational support',
        'Emergency food and supply distribution',
        'Crisis intervention and family support'
      ]
    }
  ];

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
              What <span className="text-yellow-300">We Do</span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto leading-relaxed">
              Transforming lives through targeted programs that address the most pressing needs 
              of Nigeria's vulnerable communities.
            </p>
          </motion.div>
        </Container>
      </section>

      {/* Program Overview */}
      <section className="py-20">
        <Container>
          <SectionHeading 
            title="Our Programs"
            subtitle="Comprehensive initiatives designed to create lasting impact"
          />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
            {programs.map((program, index) => (
              <motion.div
                key={program.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                onClick={() => setSelectedProgram(program.id)}
                className={`bg-white rounded-xl shadow-lg p-6 cursor-pointer transition-all hover:shadow-xl ${
                  selectedProgram === program.id ? 'ring-2 ring-blue-950' : ''
                }`}
              >
                <program.icon className="w-12 h-12 text-blue-950 mb-4" />
                <h3 className="text-xl font-semibold mb-3 text-gray-800">{program.title}</h3>
                <p className="text-gray-600 mb-4">{program.description}</p>
                {(program.beneficiaries || (program as any).locations) && (
                  <div className="flex justify-between text-sm text-blue-950 font-medium">
                    {program.beneficiaries && <span>{program.beneficiaries} served</span>}
                    {(program as any).locations && <span>{(program as any).locations}</span>}
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      {/* Detailed Program View */}
      <section className="py-20 bg-white">
        <Container>
          <motion.div
            key={selectedProgram}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-6xl mx-auto"
          >
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="relative h-[500px] rounded-2xl overflow-hidden">
                <Image
                  src={programs[selectedProgram].image}
                  alt={programs[selectedProgram].title}
                  fill
                  className="object-cover"
                />
              </div>
              <div>
                <div className="flex items-center gap-3 mb-4">
                  {React.createElement(programs[selectedProgram].icon, { 
                    className: "w-8 h-8 text-blue-950" 
                  })}
                  <h3 className="text-3xl font-bold text-gray-800">
                    {programs[selectedProgram].title}
                  </h3>
                </div>
                <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                  {programs[selectedProgram].description}
                </p>
                
                {/* Impact Stats */}
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="bg-blue-950/10 p-4 rounded-lg">
                    <div className="text-2xl font-bold text-blue-950">{programs[selectedProgram].beneficiaries}</div>
                    <div className="text-sm text-gray-600">People Served</div>
                  </div>
                  {(programs[selectedProgram] as any).locations && (
                    <div className="bg-green-100 p-4 rounded-lg">
                      <div className="text-lg font-semibold text-green-800">{(programs[selectedProgram] as any).locations}</div>
                      <div className="text-sm text-gray-600">Coverage Area</div>
                    </div>
                  )}
                </div>

                {/* Key Impact */}
                <div className="bg-yellow-100 p-4 rounded-lg mb-6">
                  <h4 className="font-semibold text-yellow-800 mb-2">Key Impact</h4>
                  <p className="text-yellow-700">{programs[selectedProgram].impact}</p>
                </div>

                {/* Activities */}
                <div>
                  <h4 className="font-semibold text-gray-800 mb-3">Program Activities</h4>
                  <ul className="space-y-2">
                    {programs[selectedProgram].activities.map((activity, index) => (
                      <li key={index} className="flex items-center gap-2">
                        <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                        <span className="text-gray-600">{activity}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </motion.div>
        </Container>
      </section>

      {/* Our Approach */}
      <section className="py-20 bg-white">
        <Container>
          <SectionHeading 
            title="Our Approach"
            subtitle="How we ensure sustainable and meaningful impact"
          />
          <div className="grid md:grid-cols-4 gap-8 mt-12">
            {[
              {
                step: '01',
                title: 'Community Assessment',
                description: 'We work closely with communities to understand their specific needs and challenges.',
                icon: Target
              },
              {
                step: '02',
                title: 'Program Design',
                description: 'Custom programs are developed based on community input and best practices.',
                icon: Building
              },
              {
                step: '03',
                title: 'Implementation',
                description: 'Programs are delivered with local partners and trained community volunteers.',
                icon: Users
              },
              {
                step: '04',
                title: 'Monitoring & Evaluation',
                description: 'Continuous assessment ensures programs achieve their intended impact.',
                icon: CheckCircle
              }
            ].map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="bg-blue-950 text-white w-16 h-16 rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">
                  {step.step}
                </div>
                <step.icon className="w-8 h-8 text-blue-950 mx-auto mb-3" />
                <h3 className="text-xl font-semibold text-gray-800 mb-3">{step.title}</h3>
                <p className="text-gray-600">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      {/* Partnership Section */}

      {/* Call to Action */}
      <section className="py-20">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center bg-gradient-to-br from-blue-50 to-green-50 rounded-2xl p-12"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
              Ready to Make a Difference?
            </h2>
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
              Join us in our mission to transform communities and improve lives across Nigeria.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a 
                href="/donate"
                className="bg-blue-950 text-white px-8 py-4 rounded-full font-semibold hover:bg-blue-900 transition-colors"
              >
                Get Involved Today
              </a>
              <a 
                href="/donate"
                className="border-2 border-blue-950 text-blue-950 px-8 py-4 rounded-full font-semibold hover:bg-blue-950 hover:text-white transition-colors"
              >
                Support Our Work
              </a>
            </div>
          </motion.div>
        </Container>
      </section>

      <Footer />
    </div>
  );
}
