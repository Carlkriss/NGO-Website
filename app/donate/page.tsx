'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { DollarSign, Heart, Users, Target, CreditCard, Smartphone, Building, CheckCircle, Calendar, Star } from 'lucide-react';
import Container from '../components/Container';
import SectionHeading from '../components/SectionHeading';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export default function DonatePage() {
  const [donationType, setDonationType] = useState('one-time');
  const [donationAmount, setDonationAmount] = useState('');
  const [customAmount, setCustomAmount] = useState('');
  const [donationPurpose, setDonationPurpose] = useState('general');
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [donorInfo, setDonorInfo] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    isAnonymous: false
  });

  const predefinedAmounts = ['25', '50', '100', '250', '500', '1000'];
  
  const donationPurposes = [
    {
      id: 'general',
      title: 'General Fund',
      description: 'Support all our programs and operations',
      icon: Heart,
      color: 'from-red-500 to-pink-500'
    },
    {
      id: 'hygiene',
      title: 'Hygiene & Sanitation',
      description: 'Provide hygiene kits and sanitation education',
      icon: Users,
      color: 'from-blue-500 to-cyan-500'
    },
    {
      id: 'women',
      title: 'Women Empowerment',
      description: 'Support women and widows with skills training',
      icon: Star,
      color: 'from-purple-500 to-indigo-500'
    },
    {
      id: 'emergency',
      title: 'Emergency Relief',
      description: 'Rapid response for crisis situations',
      icon: Target,
      color: 'from-orange-500 to-red-500'
    }
  ];

  const handleDonationSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Here you would integrate with your payment processor
    alert('Thank you for your generous donation! You will be redirected to our secure payment portal.');
  };

  const finalAmount = donationAmount === 'custom' ? customAmount : donationAmount;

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
              <span className="text-yellow-300">Donate</span> Today
            </h1>
            <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto leading-relaxed">
              Your generosity transforms lives and builds stronger communities. 
              Every donation, no matter the size, makes a meaningful difference.
            </p>
          </motion.div>
        </Container>
      </section>

      {/* Impact Preview */}
      <section className="py-20">
        <Container>
          <SectionHeading 
            title="Your Impact"
            subtitle="See how your donation creates real change"
          />
          <div className="grid md:grid-cols-3 gap-8 mt-12">
            {[
              {
                amount: '₦5,000',
                impact: 'Provides hygiene kits for 5 families',
                icon: Users,
                color: 'from-blue-500 to-blue-600'
              },
              {
                amount: '₦15,000',
                impact: 'Funds a community health workshop for 50 people',
                icon: Heart,
                color: 'from-green-500 to-green-600'
              },
              {
                amount: '₦50,000',
                impact: 'Supports a month-long women empowerment program',
                icon: Star,
                color: 'from-purple-500 to-purple-600'
              }
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow"
              >
                <div className={`bg-gradient-to-r ${item.color} p-6 text-white`}>
                  <item.icon className="w-12 h-12 mb-4" />
                  <div className="text-2xl font-bold">{item.amount}</div>
                </div>
                <div className="p-6">
                  <p className="text-gray-700 font-medium">{item.impact}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      {/* Donation Form */}
      <section className="py-20 bg-white">
        <Container>
          <div className="max-w-4xl mx-auto">
            <SectionHeading 
              title="Make Your Donation"
              subtitle="Choose your donation amount and purpose"
            />
            
            <form onSubmit={handleDonationSubmit} className="mt-12 space-y-8">
              {/* Donation Type */}
              <div>
                <h3 className="text-xl font-semibold text-gray-800 mb-4">Donation Type</h3>
                <div className="grid grid-cols-2 gap-4">
                  <button
                    type="button"
                    onClick={() => setDonationType('one-time')}
                    className={`p-4 rounded-lg border-2 transition-colors ${
                      donationType === 'one-time'
                        ? 'border-brand bg-brand/10 text-brand'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <div className="font-semibold">One-time Donation</div>
                    <div className="text-sm text-gray-600">Make a single donation</div>
                  </button>
                  <button
                    type="button"
                    onClick={() => setDonationType('monthly')}
                    className={`p-4 rounded-lg border-2 transition-colors ${
                      donationType === 'monthly'
                        ? 'border-brand bg-brand/10 text-brand'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <div className="font-semibold">Monthly Donation</div>
                    <div className="text-sm text-gray-600">Ongoing monthly support</div>
                  </button>
                </div>
              </div>

              {/* Donation Purpose */}
              <div>
                <h3 className="text-xl font-semibold text-gray-800 mb-4">Choose Your Purpose</h3>
                <div className="grid md:grid-cols-2 gap-4">
                  {donationPurposes.map((purpose) => (
                    <button
                      key={purpose.id}
                      type="button"
                      onClick={() => setDonationPurpose(purpose.id)}
                      className={`p-4 rounded-lg border-2 transition-colors text-left ${
                        donationPurpose === purpose.id
                          ? 'border-brand bg-brand/10'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <div className="flex items-center gap-3 mb-2">
                        <purpose.icon className="w-6 h-6 text-brand" />
                        <div className="font-semibold text-gray-800">{purpose.title}</div>
                      </div>
                      <div className="text-sm text-gray-600">{purpose.description}</div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Donation Amount */}
              <div>
                <h3 className="text-xl font-semibold text-gray-800 mb-4">Donation Amount (₦)</h3>
                <div className="grid grid-cols-3 md:grid-cols-6 gap-3 mb-4">
                  {predefinedAmounts.map((amount) => (
                    <button
                      key={amount}
                      type="button"
                      onClick={() => {
                        setDonationAmount(amount);
                        setCustomAmount('');
                      }}
                      className={`p-3 rounded-lg border-2 font-semibold transition-colors ${
                        donationAmount === amount
                          ? 'border-brand bg-brand text-white'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      ₦{amount}
                    </button>
                  ))}
                </div>
                <div className="flex gap-4">
                  <button
                    type="button"
                    onClick={() => {
                      setDonationAmount('custom');
                      setCustomAmount('');
                    }}
                    className={`px-4 py-2 rounded-lg border-2 font-medium transition-colors ${
                      donationAmount === 'custom'
                        ? 'border-brand bg-brand text-white'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    Custom Amount
                  </button>
                  {donationAmount === 'custom' && (
                    <input
                      type="number"
                      placeholder="Enter amount"
                      value={customAmount}
                      onChange={(e) => setCustomAmount(e.target.value)}
                      className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand focus:border-transparent"
                    />
                  )}
                </div>
              </div>

              {/* Payment Method */}
              <div>
                <h3 className="text-xl font-semibold text-gray-800 mb-4">Payment Method</h3>
                <div className="grid md:grid-cols-3 gap-4">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('card')}
                    className={`p-4 rounded-lg border-2 transition-colors ${
                      paymentMethod === 'card'
                        ? 'border-brand bg-brand/10 text-brand'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <CreditCard className="w-8 h-8 mx-auto mb-2" />
                    <div className="font-semibold">Debit/Credit Card</div>
                  </button>
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('mobile')}
                    className={`p-4 rounded-lg border-2 transition-colors ${
                      paymentMethod === 'mobile'
                        ? 'border-brand bg-brand/10 text-brand'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <Smartphone className="w-8 h-8 mx-auto mb-2" />
                    <div className="font-semibold">Mobile Money</div>
                  </button>
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('bank')}
                    className={`p-4 rounded-lg border-2 transition-colors ${
                      paymentMethod === 'bank'
                        ? 'border-brand bg-brand/10 text-brand'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <Building className="w-8 h-8 mx-auto mb-2" />
                    <div className="font-semibold">Bank Transfer</div>
                  </button>
                </div>
              </div>

              {/* Donor Information */}
              <div>
                <h3 className="text-xl font-semibold text-gray-800 mb-4">Your Information</h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      First Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={donorInfo.firstName}
                      onChange={(e) => setDonorInfo(prev => ({ ...prev, firstName: e.target.value }))}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Last Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={donorInfo.lastName}
                      onChange={(e) => setDonorInfo(prev => ({ ...prev, lastName: e.target.value }))}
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
                      value={donorInfo.email}
                      onChange={(e) => setDonorInfo(prev => ({ ...prev, email: e.target.value }))}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      value={donorInfo.phone}
                      onChange={(e) => setDonorInfo(prev => ({ ...prev, phone: e.target.value }))}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand focus:border-transparent"
                    />
                  </div>
                </div>
                
                <div className="mt-4">
                  <label className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={donorInfo.isAnonymous}
                      onChange={(e) => setDonorInfo(prev => ({ ...prev, isAnonymous: e.target.checked }))}
                      className="rounded border-gray-300 text-brand focus:ring-brand"
                    />
                    <span className="text-sm text-gray-700">Make this donation anonymous</span>
                  </label>
                </div>
              </div>

              {/* Donation Summary */}
              {finalAmount && (
                <div className="bg-gray-50 rounded-lg p-6">
                  <h3 className="text-xl font-semibold text-gray-800 mb-4">Donation Summary</h3>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span>Amount:</span>
                      <span className="font-semibold">₦{finalAmount}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Type:</span>
                      <span className="font-semibold capitalize">{donationType.replace('-', ' ')}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Purpose:</span>
                      <span className="font-semibold">
                        {donationPurposes.find(p => p.id === donationPurpose)?.title}
                      </span>
                    </div>
                    <div className="border-t pt-2 mt-2">
                      <div className="flex justify-between text-lg font-bold">
                        <span>Total:</span>
                        <span>₦{finalAmount}</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                disabled={!finalAmount || !donorInfo.firstName || !donorInfo.lastName || !donorInfo.email}
                className="w-full bg-brand text-white py-4 rounded-lg text-lg font-semibold hover:bg-brand-dark transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed"
              >
                {donationType === 'monthly' ? 'Set Up Monthly Donation' : 'Donate Now'}
              </button>
            </form>
          </div>
        </Container>
      </section>

      {/* Bank Transfer Details */}
      <section className="py-20">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl mx-auto bg-white rounded-2xl shadow-lg p-8"
          >
            <h3 className="text-2xl font-bold text-gray-800 mb-6 text-center">
              Alternative: Direct Bank Transfer
            </h3>
            <div className="bg-gradient-to-br from-brand/10 to-green/10 rounded-xl p-6">
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="font-medium text-gray-700">Account Name:</span>
                  <span className="font-semibold">Irresistible FissieE J Concept</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium text-gray-700">Account Number:</span>
                  <span className="font-mono font-semibold">0223397694</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium text-gray-700">Bank:</span>
                  <span className="font-semibold">GT Bank</span>
                </div>
              </div>
              <div className="mt-4 p-3 bg-yellow-100 rounded-lg">
                <p className="text-sm text-yellow-800">
                  <strong>Note:</strong> Please send us an email at info@fissieehelping.org 
                  with your transfer details so we can acknowledge your donation.
                </p>
              </div>
            </div>
          </motion.div>
        </Container>
      </section>

      {/* Why Donate */}
      <section className="py-20 bg-white">
        <Container>
          <SectionHeading 
            title="Why Your Donation Matters"
            subtitle="Every contribution directly improves lives in Nigerian communities"
          />
          <div className="grid md:grid-cols-3 gap-8 mt-12">
            {[
              {
                icon: Target,
                title: 'Direct Impact',
                description: '100% of donations go directly to program implementation. We have minimal overhead costs.'
              },
              {
                icon: CheckCircle,
                title: 'Transparency',
                description: 'Regular reports show exactly how your donation was used and the impact it created.'
              },
              {
                icon: Users,
                title: 'Community-Led',
                description: 'We work with local communities to ensure programs meet their actual needs.'
              }
            ].map((reason, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center p-6 rounded-xl bg-gradient-to-br from-blue-50 to-green-50"
              >
                <reason.icon className="w-12 h-12 text-brand mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-800 mb-3">{reason.title}</h3>
                <p className="text-gray-600">{reason.description}</p>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-gradient-to-r from-brand via-brand-light to-brand text-white">
        <Container>
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Donor Stories</h2>
            <p className="text-xl max-w-3xl mx-auto text-gray-200">
              Hear from those who have supported our mission
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {[
              {
                name: 'Dr. Amina Kano',
                role: 'Monthly Donor',
                quote: 'Seeing the direct impact of my monthly donations through their transparent reporting gives me confidence that my contribution truly matters.',
                image: '/testimonial (7).jpg'
              },
              {
                name: 'Ibrahim Musa',
                role: 'Corporate Partner',
                quote: 'FissieE J Foundation\'s work in rural communities aligns perfectly with our company\'s social responsibility goals. Their professionalism is outstanding.',
                image: '/testimonial (8).jpg'
              }
            ].map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20"
              >
                <div className="flex items-center gap-4 mb-4">
                  <div className="relative w-16 h-16 rounded-full overflow-hidden">
                    <Image
                      src={testimonial.image}
                      alt={testimonial.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <div className="font-semibold text-lg">{testimonial.name}</div>
                    <div className="text-gray-200">{testimonial.role}</div>
                  </div>
                </div>
                <p className="text-gray-200 italic">"{testimonial.quote}"</p>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      <Footer />
    </div>
  );
}
