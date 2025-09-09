'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Clock, Send, User, MessageSquare, Building } from 'lucide-react';
import Container from '../components/Container';
import SectionHeading from '../components/SectionHeading';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    subject: '',
    inquiryType: 'general',
    message: '',
    organization: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Here you would typically send the form data to your backend
    alert('Thank you for your message! We will get back to you within 24 hours.');
    setFormData({
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      subject: '',
      inquiryType: 'general',
      message: '',
      organization: ''
    });
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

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
              Contact <span className="text-yellow-300">Us</span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto leading-relaxed">
              Get in touch with us. We'd love to hear from you and answer any questions 
              you may have about our work or how you can get involved.
            </p>
          </motion.div>
        </Container>
      </section>

      {/* Contact Information */}
      <section className="py-20">
        <Container>
          <SectionHeading 
            title="Get in Touch"
            subtitle="Multiple ways to reach our team"
          />
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mt-12">
            {[
              {
                icon: Phone,
                title: 'Call Us',
                details: ['+234 802 316 5665'],
                color: 'from-blue-500 to-blue-600'
              },
              {
                icon: Mail,
                title: 'Email Us',
                details: ['info@fissieehelping.org', 'contact@fissieehelping.org'],
                color: 'from-green-500 to-green-600'
              },
              {
                icon: MapPin,
                title: 'Visit Us',
                details: ['Kano, Nigeria', 'Northern Nigeria'],
                color: 'from-purple-500 to-purple-600'
              },
              {
                icon: Clock,
                title: 'Office Hours',
                details: ['Mon - Fri: 9AM - 5PM', 'Emergency: 24/7'],
                color: 'from-orange-500 to-orange-600'
              }
            ].map((contact, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow"
              >
                <div className={`bg-gradient-to-r ${contact.color} p-6 text-white`}>
                  <contact.icon className="w-12 h-12 mb-4" />
                  <h3 className="text-xl font-semibold">{contact.title}</h3>
                </div>
                <div className="p-6">
                  {contact.details.map((detail, idx) => (
                    <p key={idx} className="text-gray-600 mb-1">{detail}</p>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      {/* Contact Form */}
      <section className="py-20 bg-white">
        <Container>
          <div className="max-w-4xl mx-auto">
            <SectionHeading 
              title="Send Us a Message"
              subtitle="Fill out the form below and we'll get back to you soon"
            />
            
            <motion.form
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              onSubmit={handleSubmit}
              className="mt-12 bg-white rounded-2xl shadow-lg p-8"
            >
              {/* Inquiry Type */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Type of Inquiry *
                </label>
                <select
                  name="inquiryType"
                  required
                  value={formData.inquiryType}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand focus:border-transparent"
                >
                  <option value="general">General Information</option>
                  <option value="volunteer">Volunteer Opportunities</option>
                  <option value="donation">Donation Inquiry</option>
                  <option value="partnership">Partnership/Collaboration</option>
                  <option value="media">Media/Press Inquiry</option>
                  <option value="support">Support Request</option>
                </select>
              </div>

              {/* Name Fields */}
              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    First Name *
                  </label>
                  <input
                    type="text"
                    name="firstName"
                    required
                    value={formData.firstName}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand focus:border-transparent"
                    placeholder="Enter your first name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Last Name *
                  </label>
                  <input
                    type="text"
                    name="lastName"
                    required
                    value={formData.lastName}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand focus:border-transparent"
                    placeholder="Enter your last name"
                  />
                </div>
              </div>

              {/* Contact Information */}
              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand focus:border-transparent"
                    placeholder="your.email@example.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand focus:border-transparent"
                    placeholder="+234 xxx xxx xxxx"
                  />
                </div>
              </div>

              {/* Organization */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Organization (Optional)
                </label>
                <input
                  type="text"
                  name="organization"
                  value={formData.organization}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand focus:border-transparent"
                  placeholder="Your organization name"
                />
              </div>

              {/* Subject */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Subject *
                </label>
                <input
                  type="text"
                  name="subject"
                  required
                  value={formData.subject}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand focus:border-transparent"
                  placeholder="Brief subject of your message"
                />
              </div>

              {/* Message */}
              <div className="mb-8">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Message *
                </label>
                <textarea
                  name="message"
                  required
                  rows={6}
                  value={formData.message}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand focus:border-transparent"
                  placeholder="Please provide details about your inquiry..."
                />
              </div>

              {/* Submit Button */}
              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full bg-brand text-white py-4 rounded-lg text-lg font-semibold hover:bg-brand-dark transition-colors flex items-center justify-center gap-3"
              >
                <Send className="w-5 h-5" />
                Send Message
              </motion.button>
            </motion.form>
          </div>
        </Container>
      </section>

      {/* Map/Location Section */}
      <section className="py-20">
        <Container>
          <SectionHeading 
            title="Find Us"
            subtitle="Our location and service areas"
          />
          <div className="mt-12 bg-white rounded-2xl shadow-lg overflow-hidden">
            <div className="grid md:grid-cols-2">
              <div className="p-8">
                <h3 className="text-2xl font-bold text-gray-800 mb-6">Our Service Areas</h3>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-6 h-6 text-brand flex-shrink-0 mt-1" />
                    <div>
                      <h4 className="font-semibold text-gray-800">Primary Location</h4>
                      <p className="text-gray-600">Kano State, Nigeria</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <MapPin className="w-6 h-6 text-brand flex-shrink-0 mt-1" />
                    <div>
                      <h4 className="font-semibold text-gray-800">Extended Reach</h4>
                      <p className="text-gray-600">Kaduna, Jigawa, Bauchi, and surrounding communities</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Building className="w-6 h-6 text-brand flex-shrink-0 mt-1" />
                    <div>
                      <h4 className="font-semibold text-gray-800">Program Centers</h4>
                      <p className="text-gray-600">50+ communities across Northern Nigeria</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="relative h-64 md:h-auto bg-gradient-to-br from-brand/20 to-green/20 flex items-center justify-center">
                <div className="text-center text-gray-600">
                  <MapPin className="w-16 h-16 mx-auto mb-4 text-brand" />
                  <p className="text-lg font-medium">Interactive Map</p>
                  <p className="text-sm">Coming Soon</p>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Emergency Contact */}
      <section className="py-20 bg-gradient-to-r from-brand via-brand-light to-brand text-white">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Emergency Support</h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto text-gray-200">
              Need immediate assistance or reporting an urgent community need? 
              Contact our emergency response team.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a 
                href="tel:+2348023165665"
                className="bg-red-600 text-white px-8 py-4 rounded-full font-semibold hover:bg-red-700 transition-colors flex items-center justify-center gap-2"
              >
                <Phone className="w-5 h-5" />
                Emergency Hotline
              </a>
              <a 
                href="mailto:emergency@fissieehelping.org"
                className="border-2 border-white px-8 py-4 rounded-full font-semibold hover:bg-white hover:text-brand transition-colors flex items-center justify-center gap-2"
              >
                <Mail className="w-5 h-5" />
                Emergency Email
              </a>
            </div>
          </motion.div>
        </Container>
      </section>

      <Footer />
    </div>
  );
}