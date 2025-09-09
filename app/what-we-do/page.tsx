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
      image: '/testimonial (1).jpg',
      beneficiaries: '10,000+',
      locations: '25+ Communities',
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
      image: '/testimonial (7).jpg',
      beneficiaries: '3,500+',
      locations: '15+ Communities',
      impact: 'Improved economic independence for 75% of participants',
      activities: [
        'Skills training and capacity building',
        'Micro-finance and savings groups',
        'Psychosocial support services',
        'Emergency relief assistance'
      ]
    },
    {
      id: 2,
      title: 'Children & Youth Development',
      icon: GraduationCap,
      description: 'Educational and developmental programs focused on children and youth, providing them with essential life skills, health education, and opportunities for growth.',
      image: '/testimonial (8).jpg',
      beneficiaries: '5,000+',
      locations: '30+ Schools',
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
      image: '/testimonial (9).jpg',
      beneficiaries: '8,000+',
      locations: '20+ Communities',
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
      description: 'Rapid response programs providing emergency assistance during crises, natural disasters, and urgent community needs.',
      image: '/testimonial (10).jpg',
      beneficiaries: '2,000+',
      locations: 'Emergency Response Areas',
      impact: 'Provided critical support during 15+ emergency situations',
      activities: [
        'Emergency food and supply distribution',
        'Temporary shelter assistance',
        'Medical emergency response',
        'Post-disaster recovery support'
      ]
    }
  ];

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
                  selectedProgram === program.id ? 'ring-2 ring-brand' : ''
                }`}
              >
                <program.icon className="w-12 h-12 text-brand mb-4" />
                <h3 className="text-xl font-semibold mb-3 text-gray-800">{program.title}</h3>
                <p className="text-gray-600 mb-4">{program.description}</p>
                <div className="flex justify-between text-sm text-brand font-medium">
                  <span>{program.beneficiaries} served</span>
                  <span>{program.locations}</span>
                </div>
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
              <div className="relative h-96 rounded-2xl overflow-hidden">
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
                    className: "w-8 h-8 text-brand" 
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
                  <div className="bg-brand/10 p-4 rounded-lg">
                    <div className="text-2xl font-bold text-brand">{programs[selectedProgram].beneficiaries}</div>
                    <div className="text-sm text-gray-600">People Served</div>
                  </div>
                  <div className="bg-green-100 p-4 rounded-lg">
                    <div className="text-lg font-semibold text-green-800">{programs[selectedProgram].locations}</div>
                    <div className="text-sm text-gray-600">Coverage Area</div>
                  </div>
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

      {/* Success Stories */}
      <section className="py-20">
        <Container>
          <SectionHeading 
            title="Success Stories"
            subtitle="Real impact in the lives of those we serve"
          />
          <div className="grid md:grid-cols-3 gap-8 mt-12">
            {[
              {
                name: 'Aisha Mohammed',
                location: 'Kano State',
                story: 'Through our hygiene awareness program, Aisha learned proper sanitation practices that helped prevent waterborne diseases in her family of 8.',
                image: '/testimonial (11).jpg',
                program: 'Hygiene & Sanitation'
              },
              {
                name: 'Fatima Ibrahim',
                location: 'Kaduna State',
                story: 'Our women empowerment program helped Fatima start a small business, enabling her to support her children after losing her husband.',
                image: '/testimonial (12).jpg',
                program: 'Women Support'
              },
              {
                name: 'Community Health Impact',
                location: 'Rural Kano',
                story: 'Our mobile health clinic brought medical care to 500+ families who had never received professional healthcare services.',
                image: '/WhatsApp Image 2025-08-11 at 14.25.38_01db1bd0.jpg',
                program: 'Community Health'
              }
            ].map((story, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow"
              >
                <div className="relative h-48">
                  <Image
                    src={story.image}
                    alt={story.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="p-6">
                  <div className="text-sm text-brand font-medium mb-2">{story.program}</div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">{story.name}</h3>
                  <div className="flex items-center gap-1 text-sm text-gray-500 mb-3">
                    <MapPin className="w-4 h-4" />
                    {story.location}
                  </div>
                  <p className="text-gray-600">{story.story}</p>
                </div>
              </motion.div>
            ))}
          </div>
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
                <div className="bg-brand text-white w-16 h-16 rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">
                  {step.step}
                </div>
                <step.icon className="w-8 h-8 text-brand mx-auto mb-3" />
                <h3 className="text-xl font-semibold text-gray-800 mb-3">{step.title}</h3>
                <p className="text-gray-600">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      {/* Partnership Section */}
      <section className="py-20 bg-gradient-to-r from-brand via-brand-light to-brand text-white">
        <Container>
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Our Partners</h2>
            <p className="text-xl max-w-3xl mx-auto text-gray-200">
              Working together with local governments, international organizations, and community leaders 
              to amplify our impact and reach more communities in need.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                type: 'Government Partners',
                description: 'Collaborating with state and local government agencies to align our programs with national health and development priorities.',
                icon: Building
              },
              {
                type: 'International Organizations',
                description: 'Working with global NGOs and development agencies to share best practices and expand our reach.',
                icon: Users
              },
              {
                type: 'Community Leaders',
                description: 'Partnering with traditional and religious leaders to ensure cultural sensitivity and community buy-in.',
                icon: Heart
              }
            ].map((partner, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20"
              >
                <partner.icon className="w-12 h-12 text-yellow-300 mb-4" />
                <h3 className="text-xl font-semibold mb-3">{partner.type}</h3>
                <p className="text-gray-200">{partner.description}</p>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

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
                href="/take-action"
                className="bg-brand text-white px-8 py-4 rounded-full font-semibold hover:bg-brand-dark transition-colors"
              >
                Get Involved Today
              </a>
              <a 
                href="/donate"
                className="border-2 border-brand text-brand px-8 py-4 rounded-full font-semibold hover:bg-brand hover:text-white transition-colors"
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
