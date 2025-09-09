'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Users, Heart, Calendar, MapPin, Camera, CheckCircle, DollarSign, Share2, HandHeart } from 'lucide-react';
import Container from '../components/Container';
import SectionHeading from '../components/SectionHeading';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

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
  }
];

const galleryImages = [
  {
    src: '/testimonial (1).jpg',
    title: 'Community Health Workshop',
    category: 'education',
    description: 'Women participating in hygiene education session in Kano community'
  },
  {
    src: '/testimonial (7).jpg',
    title: 'Hygiene Kit Distribution',
    category: 'support',
    description: 'Distributing essential hygiene supplies to widows and vulnerable families'
  },
  {
    src: '/testimonial (8).jpg',
    title: 'Children\'s Health Program',
    category: 'education',
    description: 'Teaching proper handwashing techniques to school children'
  },
  {
    src: '/testimonial (9).jpg',
    title: 'Community Outreach',
    category: 'outreach',
    description: 'Engaging with community leaders about sanitation practices'
  },
  {
    src: '/testimonial (10).jpg',
    title: 'Women Empowerment Session',
    category: 'support',
    description: 'Empowering women with health knowledge and resources'
  },
  {
    src: '/testimonial (11).jpg',
    title: 'Health Education Workshop',
    category: 'education',
    description: 'Interactive session on hygiene and sanitation awareness'
  }
];

export default function TakeActionPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [showApplicationForm, setShowApplicationForm] = useState(false);
  const [selectedOpportunity, setSelectedOpportunity] = useState<Opportunity | null>(null);
  const [selectedImage, setSelectedImage] = useState<number | null>(null);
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

  const categories = ['All', 'Education', 'Marketing', 'Healthcare'];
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
              Take <span className="text-yellow-300">Action</span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto leading-relaxed">
              Join us in creating positive change. Whether through volunteering, donating, 
              or spreading awareness, your action makes a difference.
            </p>
          </motion.div>
        </Container>
      </section>

      {/* Ways to Help */}
      <section className="py-20">
        <Container>
          <SectionHeading 
            title="Ways You Can Help"
            subtitle="Multiple ways to support our mission and make an impact"
          />
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mt-12">
            {[
              {
                icon: Users,
                title: 'Volunteer',
                description: 'Join our team of dedicated volunteers and directly impact communities.',
                action: 'Learn More',
                color: 'from-blue-500 to-blue-600',
                href: '/contact'
              },
              {
                icon: DollarSign,
                title: 'Donate',
                description: 'Make a financial contribution to support our programs and initiatives.',
                action: 'Donate Today',
                color: 'from-green-500 to-green-600',
                href: '/donate'
              },
              {
                icon: Share2,
                title: 'Spread Awareness',
                description: 'Share our mission on social media and help us reach more people.',
                action: 'Share Now',
                color: 'from-purple-500 to-purple-600',
                href: '#awareness'
              },
              {
                icon: HandHeart,
                title: 'Corporate Partnership',
                description: 'Partner with us to create larger-scale community impact.',
                action: 'Learn More',
                color: 'from-orange-500 to-orange-600',
                href: '/contact'
              }
            ].map((way, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow"
              >
                <div className={`bg-gradient-to-r ${way.color} p-6 text-white`}>
                  <way.icon className="w-12 h-12 mb-4" />
                  <h3 className="text-xl font-semibold">{way.title}</h3>
                </div>
                <div className="p-6">
                  <p className="text-gray-600 mb-4">{way.description}</p>
                  <a 
                    href={way.href}
                    className="inline-block bg-brand text-white px-6 py-2 rounded-full font-medium hover:bg-brand-dark transition-colors"
                  >
                    {way.action}
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      {/* Volunteer Opportunities */}
      <section id="volunteer" className="py-20 bg-white">
        <Container>
          <SectionHeading 
            title="Volunteer Opportunities"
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
                  <h3 className="text-xl font-semibold text-gray-800 mb-3">{opportunity.title}</h3>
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

      {/* Photo Gallery */}
      <section className="py-20">
        <Container>
          <SectionHeading 
            title="See Our Impact"
            subtitle="Photos from our programs and community initiatives"
          />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
            {galleryImages.map((image, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                onClick={() => setSelectedImage(index)}
                className="relative h-64 rounded-xl overflow-hidden cursor-pointer group"
              >
                <Image
                  src={image.src}
                  alt={image.title}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                  <div className="p-4 text-white">
                    <h3 className="font-semibold mb-1">{image.title}</h3>
                    <p className="text-sm text-gray-200">{image.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      {/* Image Modal */}
      {selectedImage !== null && (
        <div className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center p-4 z-50">
          <div className="relative max-w-4xl w-full">
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-4 right-4 text-white text-2xl z-10 bg-black/50 rounded-full w-10 h-10 flex items-center justify-center"
            >
              ×
            </button>
            <div className="relative h-96 md:h-[600px] rounded-xl overflow-hidden">
              <Image
                src={galleryImages[selectedImage].src}
                alt={galleryImages[selectedImage].title}
                fill
                className="object-cover"
              />
            </div>
            <div className="bg-white p-6 rounded-b-xl">
              <h3 className="text-xl font-semibold text-gray-800 mb-2">
                {galleryImages[selectedImage].title}
              </h3>
              <p className="text-gray-600">{galleryImages[selectedImage].description}</p>
            </div>
          </div>
        </div>
      )}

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

      {/* Impact Statistics */}
      <section className="py-20 bg-gradient-to-r from-brand via-brand-light to-brand text-white">
        <Container>
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Your Action Creates Impact</h2>
            <p className="text-xl max-w-3xl mx-auto text-gray-200">
              See how collective action from volunteers and supporters transforms communities
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { number: '500+', label: 'Active Volunteers' },
              { number: '25,000+', label: 'Hours Contributed' },
              { number: '15,000+', label: 'Lives Improved' },
              { number: '50+', label: 'Communities Reached' }
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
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
              Ready to Take Action?
            </h2>
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
              Your involvement makes a real difference. Start your journey with us today.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button 
                onClick={() => setShowApplicationForm(true)}
                className="bg-brand text-white px-8 py-4 rounded-full font-semibold hover:bg-brand-dark transition-colors"
              >
                Volunteer Now
              </button>
              <a 
                href="/donate"
                className="border-2 border-brand text-brand px-8 py-4 rounded-full font-semibold hover:bg-brand hover:text-white transition-colors"
              >
                Make a Donation
              </a>
            </div>
          </motion.div>
        </Container>
      </section>

      <Footer />
    </div>
  );
}
