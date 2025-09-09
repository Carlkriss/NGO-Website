'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import Container from '../components/Container';
import SectionHeading from '../components/SectionHeading';

interface Opportunity {
  id: string;
  title: string;
  category: string;
  location: string;
  timeCommitment: string;
  description: string;
  requirements: string[];
  image: string;
  urgency: 'low' | 'medium' | 'high';
}

const opportunities: Opportunity[] = [
  {
    id: '1',
    title: 'Community Outreach Coordinator',
    category: 'Education',
    location: 'Field Work',
    timeCommitment: '15-20 hours/week',
    description: 'Help coordinate educational programs in rural communities. Work directly with children and families to implement literacy and numeracy programs.',
    requirements: ['Bachelor\'s degree preferred', 'Experience with children', 'Local language proficiency', 'Own transportation'],
    image: '/testimonial (1).jpg',
    urgency: 'high'
  },
  {
    id: '2',
    title: 'Digital Content Creator',
    category: 'Marketing',
    location: 'Remote',
    timeCommitment: '5-10 hours/week',
    description: 'Create engaging content for our social media platforms and website. Help tell our story and amplify our impact through digital storytelling.',
    requirements: ['Social media experience', 'Basic photo/video editing', 'Creative writing skills', 'Canva or Adobe proficiency'],
    image: '/testimonial (7).jpg',
    urgency: 'medium'
  },
  {
    id: '3',
    title: 'Mobile Health Assistant',
    category: 'Healthcare',
    location: 'Mobile Clinics',
    timeCommitment: 'Weekends',
    description: 'Support mobile health teams in providing basic healthcare services to underserved communities. Assist with patient registration and health education.',
    requirements: ['Healthcare background', 'First aid certification', 'Compassionate nature', 'Physical fitness for field work'],
    image: '/testimonial (8).jpg',
    urgency: 'high'
  },
  {
    id: '4',
    title: 'Financial Literacy Trainer',
    category: 'Economic Empowerment',
    location: 'Community Centers',
    timeCommitment: '10 hours/week',
    description: 'Deliver financial literacy workshops to help community members develop money management skills and access to financial services.',
    requirements: ['Finance or business background', 'Training experience', 'Public speaking skills', 'Local language skills'],
    image: '/testimonial (9).jpg',
    urgency: 'medium'
  },
  {
    id: '5',
    title: 'Grant Writer',
    category: 'Fundraising',
    location: 'Remote/Office',
    timeCommitment: 'Project-based',
    description: 'Research and write compelling grant proposals to secure funding for our programs. Work with program teams to develop funding strategies.',
    requirements: ['Grant writing experience', 'Excellent writing skills', 'Research abilities', 'Attention to detail'],
    image: '/testimonial (10).jpg',
    urgency: 'low'
  },
  {
    id: '6',
    title: 'Youth Mentor',
    category: 'Youth Development',
    location: 'Community Centers',
    timeCommitment: '5 hours/week',
    description: 'Mentor young people aged 14-24 in career development, life skills, and personal growth. Help them navigate challenges and achieve their goals.',
    requirements: ['Experience with youth', 'Mentoring background', 'Positive role model', 'Reliability and consistency'],
    image: '/testimonial (11).jpg',
    urgency: 'medium'
  }
];

const categories = ['All', 'Education', 'Marketing', 'Healthcare', 'Economic Empowerment', 'Fundraising', 'Youth Development'];

export default function VolunteerPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [showApplicationForm, setShowApplicationForm] = useState(false);
  const [selectedOpportunity, setSelectedOpportunity] = useState<Opportunity | null>(null);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    address: '',
    experience: '',
    motivation: '',
    availability: '',
    opportunityId: ''
  });

  const filteredOpportunities = selectedCategory === 'All' 
    ? opportunities 
    : opportunities.filter(opp => opp.category === selectedCategory);

  const handleApply = (opportunity: Opportunity) => {
    setSelectedOpportunity(opportunity);
    setFormData(prev => ({ ...prev, opportunityId: opportunity.id }));
    setShowApplicationForm(true);
  };

  const handleSubmitApplication = (e: React.FormEvent) => {
    e.preventDefault();
    // Here you would typically send the application to your backend
    alert('Thank you for your application! We will review it and get back to you soon.');
    setShowApplicationForm(false);
    setFormData({
      fullName: '',
      email: '',
      phone: '',
      address: '',
      experience: '',
      motivation: '',
      availability: '',
      opportunityId: ''
    });
  };

  const getUrgencyColor = (urgency: string) => {
    switch (urgency) {
      case 'high': return 'bg-red-100 text-red-800 border-red-200';
      case 'medium': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'low': return 'bg-green-100 text-green-800 border-green-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
      {/* Hero Section */}
      <section className="py-16 bg-gradient-to-r from-brand via-brand-light to-brand">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center text-white"
          >
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Join Our <span className="text-yellow-300">Volunteer</span> Community
            </h1>
            <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto">
              Make a meaningful difference in your community. Find volunteer opportunities that match your skills and passion.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button 
                onClick={() => setShowApplicationForm(true)}
                className="bg-white text-brand px-8 py-4 rounded-full font-semibold hover:bg-gray-100 transition-colors"
              >
                Apply Now
              </button>
              <a 
                href="#opportunities" 
                className="border-2 border-white px-8 py-4 rounded-full font-semibold hover:bg-white hover:text-brand transition-colors"
              >
                View Opportunities
              </a>
            </div>
          </motion.div>
        </Container>
      </section>

      {/* Impact Stats */}
      <section className="py-16">
        <Container>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { number: '500+', label: 'Active Volunteers' },
              { number: '25,000+', label: 'Hours Contributed' },
              { number: '15', label: 'Program Areas' },
              { number: '50+', label: 'Communities Served' }
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-3xl md:text-4xl font-bold text-brand mb-2">{stat.number}</div>
                <div className="text-gray-600">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      {/* Why Volunteer */}
      <section className="py-16 bg-white">
        <Container>
          <SectionHeading 
            title="Why Volunteer With Us?"
            subtitle="Discover the benefits of joining our volunteer community"
          />
          <div className="grid md:grid-cols-3 gap-8 mt-12">
            {[
              {
                icon: '🌱',
                title: 'Personal Growth',
                description: 'Develop new skills, gain experience, and discover your potential while making a difference.'
              },
              {
                icon: '🤝',
                title: 'Community Impact',
                description: 'See firsthand how your contributions create positive change in communities that need it most.'
              },
              {
                icon: '💼',
                title: 'Professional Development',
                description: 'Build your resume, network with professionals, and gain valuable work experience.'
              },
              {
                icon: '❤️',
                title: 'Personal Fulfillment',
                description: 'Experience the joy and satisfaction that comes from helping others and serving your community.'
              },
              {
                icon: '🎓',
                title: 'Learning Opportunities',
                description: 'Access training programs, workshops, and educational resources to enhance your capabilities.'
              },
              {
                icon: '🌍',
                title: 'Global Perspective',
                description: 'Gain insights into global issues and develop a deeper understanding of social challenges.'
              }
            ].map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center p-6 rounded-xl bg-gradient-to-br from-blue-50 to-green-50 hover:shadow-lg transition-shadow"
              >
                <div className="text-4xl mb-4">{benefit.icon}</div>
                <h3 className="text-xl font-semibold mb-3 text-gray-800">{benefit.title}</h3>
                <p className="text-gray-600">{benefit.description}</p>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      {/* Volunteer Opportunities */}
      <section id="opportunities" className="py-16">
        <Container>
          <SectionHeading 
            title="Current Opportunities"
            subtitle="Find the perfect volunteer role that matches your skills and interests"
          />
          
          {/* Category Filter */}
          <div className="flex flex-wrap gap-3 justify-center mt-8 mb-12">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-3 rounded-full font-medium transition-colors ${
                  selectedCategory === category
                    ? 'bg-brand text-white'
                    : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Opportunities Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredOpportunities.map((opportunity, index) => (
              <motion.div
                key={opportunity.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow"
              >
                <div className="relative h-48">
                  <Image
                    src={opportunity.image}
                    alt={opportunity.title}
                    fill
                    className="object-cover"
                  />
                  <div className={`absolute top-4 right-4 px-3 py-1 rounded-full text-sm font-medium border ${getUrgencyColor(opportunity.urgency)}`}>
                    {opportunity.urgency.charAt(0).toUpperCase() + opportunity.urgency.slice(1)} Priority
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex justify-between items-start mb-3">
                    <h3 className="text-xl font-semibold text-gray-800">{opportunity.title}</h3>
                  </div>
                  <div className="space-y-2 mb-4">
                    <div className="flex items-center text-sm text-gray-600">
                      <span className="font-medium">Category:</span> <span className="ml-2">{opportunity.category}</span>
                    </div>
                    <div className="flex items-center text-sm text-gray-600">
                      <span className="font-medium">Location:</span> <span className="ml-2">{opportunity.location}</span>
                    </div>
                    <div className="flex items-center text-sm text-gray-600">
                      <span className="font-medium">Time:</span> <span className="ml-2">{opportunity.timeCommitment}</span>
                    </div>
                  </div>
                  <p className="text-gray-600 mb-4 line-clamp-3">{opportunity.description}</p>
                  <button
                    onClick={() => handleApply(opportunity)}
                    className="w-full bg-brand text-white py-3 rounded-lg font-semibold hover:bg-brand-dark transition-colors"
                  >
                    Apply Now
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      {/* Application Form Modal */}
      {showApplicationForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
          >
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-gray-800">
                  Volunteer Application
                  {selectedOpportunity && (
                    <span className="block text-lg font-normal text-brand mt-1">
                      {selectedOpportunity.title}
                    </span>
                  )}
                </h2>
                <button
                  onClick={() => setShowApplicationForm(false)}
                  className="text-gray-500 hover:text-gray-700 text-2xl"
                >
                  ×
                </button>
              </div>
              
              <form onSubmit={handleSubmitApplication} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.fullName}
                      onChange={(e) => setFormData(prev => ({ ...prev, fullName: e.target.value }))}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand focus:border-transparent"
                    />
                  </div>
                </div>
                
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Address
                    </label>
                    <input
                      type="text"
                      value={formData.address}
                      onChange={(e) => setFormData(prev => ({ ...prev, address: e.target.value }))}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand focus:border-transparent"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Relevant Experience
                  </label>
                  <textarea
                    value={formData.experience}
                    onChange={(e) => setFormData(prev => ({ ...prev, experience: e.target.value }))}
                    rows={4}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand focus:border-transparent"
                    placeholder="Tell us about your relevant experience, skills, or qualifications..."
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Why do you want to volunteer with us? *
                  </label>
                  <textarea
                    required
                    value={formData.motivation}
                    onChange={(e) => setFormData(prev => ({ ...prev, motivation: e.target.value }))}
                    rows={4}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand focus:border-transparent"
                    placeholder="Share your motivation and what you hope to achieve..."
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Availability *
                  </label>
                  <textarea
                    required
                    value={formData.availability}
                    onChange={(e) => setFormData(prev => ({ ...prev, availability: e.target.value }))}
                    rows={3}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand focus:border-transparent"
                    placeholder="When are you available? Include days, times, and any constraints..."
                  />
                </div>

                <div className="flex gap-4 pt-4">
                  <button
                    type="button"
                    onClick={() => setShowApplicationForm(false)}
                    className="flex-1 px-6 py-3 border border-gray-300 rounded-lg font-medium text-gray-700 hover:bg-gray-50 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 px-6 py-3 bg-brand text-white rounded-lg font-medium hover:bg-brand-dark transition-colors"
                  >
                    Submit Application
                  </button>
                </div>
              </form>
            </div>
          </motion.div>
        </div>
      )}

      {/* Volunteer Resources */}
      <section className="py-16 bg-white">
        <Container>
          <SectionHeading 
            title="Volunteer Resources"
            subtitle="Tools and information to help you make the most of your volunteer experience"
          />
          <div className="grid md:grid-cols-3 gap-8 mt-12">
            {[
              {
                title: 'Volunteer Handbook',
                description: 'Complete guide to policies, procedures, and expectations for volunteers.',
                icon: '📋',
                action: 'Download PDF'
              },
              {
                title: 'Training Materials',
                description: 'Access online training modules and certification programs.',
                icon: '🎓',
                action: 'Start Learning'
              },
              {
                title: 'Time Tracking',
                description: 'Log your volunteer hours and track your impact over time.',
                icon: '⏰',
                action: 'Track Hours'
              }
            ].map((resource, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-gradient-to-br from-blue-50 to-green-50 p-6 rounded-xl hover:shadow-lg transition-shadow"
              >
                <div className="text-4xl mb-4">{resource.icon}</div>
                <h3 className="text-xl font-semibold mb-3">{resource.title}</h3>
                <p className="text-gray-600 mb-4">{resource.description}</p>
                <button className="text-brand font-semibold hover:text-brand-dark transition-colors">
                  {resource.action} →
                </button>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      {/* Contact Section */}
      <section className="py-16 bg-gradient-to-r from-brand via-brand-light to-brand text-white">
        <Container>
          <div className="text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Have Questions About Volunteering?
            </h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto">
              Our volunteer coordinator is here to help you find the perfect opportunity and answer any questions you may have.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a 
                href="mailto:volunteers@example.org"
                className="bg-white text-brand px-8 py-4 rounded-full font-semibold hover:bg-gray-100 transition-colors"
              >
                Email Us
              </a>
              <a 
                href="tel:+1234567890"
                className="border-2 border-white px-8 py-4 rounded-full font-semibold hover:bg-white hover:text-brand transition-colors"
              >
                Call Us
              </a>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
