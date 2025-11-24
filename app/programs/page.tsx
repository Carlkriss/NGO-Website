"use client";
import { motion } from "framer-motion";
import { Droplets, Heart, Users, BookOpen, Zap, ChevronRight } from "lucide-react";
import Navbar from "@/app/components/Navbar";
import Footer from "@/app/components/Footer";
import Container from "@/app/components/Container";

export default function ProgramsPage() {
  const programs = [
    {
      id: 1,
      title: "Community Hygiene Education",
      description: "Comprehensive hygiene education programs delivered directly to communities across Nigeria, focusing on practical skills and sustainable behavior change.",
      icon: BookOpen,
      features: [
        "Door-to-door education sessions",
        "Community workshops and demonstrations",
        "Local language materials and resources",
        "Follow-up support and monitoring"
      ],
      impact: "15,000+ families reached",
      image: "/1.jpg"
    },
    {
      id: 2,
      title: "School Health Programs",
      description: "Implementing comprehensive health and hygiene programs in schools to create healthy learning environments and build lifelong healthy habits.",
      icon: Users,
      features: [
        "Student hygiene training",
        "Teacher capacity building",
        "School infrastructure assessment",
        "Health clubs and peer education"
      ],
      impact: "25 schools, 3,800+ students",
      image: "/3.jpg"
    },
    {
      id: 3,
      title: "Emergency WASH Response",
      description: "Rapid response programs providing immediate hygiene and sanitation support to communities affected by emergencies and natural disasters.",
      icon: Zap,
      features: [
        "Emergency hygiene kits distribution",
        "Temporary sanitation facilities",
        "Water treatment and purification",
        "Community mobilization and education"
      ],
      impact: "500+ families assisted",
      image: "/4.jpg"
    },
    {
      id: 4,
      title: "Women's Empowerment Initiative",
      description: "Empowering women and girls through hygiene education, menstrual health management, and leadership development programs.",
      icon: Heart,
      features: [
        "Menstrual health education",
        "Female hygiene product access",
        "Women's leadership training",
        "Income generation opportunities"
      ],
      impact: "2,000+ women empowered",
      image: "/5.jpg"
    },
    {
      id: 5,
      title: "Community Water Projects",
      description: "Supporting communities in accessing clean water through infrastructure development, maintenance training, and water quality monitoring.",
      icon: Droplets,
      features: [
        "Water point rehabilitation",
        "Community-led maintenance",
        "Water quality testing",
        "Governance and management training"
      ],
      impact: "30+ water points improved",
      image: "/6.jpg"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-blue-600 via-purple-600 to-teal-600 text-white">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Our Programs
            </h1>
            <p className="text-xl md:text-2xl max-w-3xl mx-auto leading-relaxed opacity-90">
              Comprehensive initiatives designed to advance SDG 6 and create lasting 
              impact in communities across Nigeria through education, empowerment, and sustainable development.
            </p>
          </motion.div>
        </Container>
      </section>

      {/* Programs Grid */}
      <section className="py-16 bg-white">
        <Container>
          <div className="space-y-16">
            {programs.map((program, index) => (
              <motion.div
                key={program.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className={`grid lg:grid-cols-2 gap-12 items-center ${
                  index % 2 === 1 ? 'lg:grid-flow-col-dense' : ''
                }`}
              >
                <div className={index % 2 === 1 ? 'lg:order-2' : ''}>
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center">
                      <program.icon className="w-8 h-8 text-white" />
                    </div>
                    <div>
                      <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
                        {program.title}
                      </h2>
                      <div className="text-blue-600 font-semibold mt-1">
                        {program.impact}
                      </div>
                    </div>
                  </div>
                  
                  <p className="text-gray-600 text-lg leading-relaxed mb-6">
                    {program.description}
                  </p>
                  
                  <div className="space-y-3 mb-8">
                    <h3 className="text-xl font-semibold text-gray-800 mb-4">
                      Key Features:
                    </h3>
                    {program.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-center gap-3">
                        <div className="w-2 h-2 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full"></div>
                        <span className="text-gray-600">{feature}</span>
                      </div>
                    ))}
                  </div>
                  
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-8 py-3 rounded-full font-semibold hover:shadow-lg transition-all duration-300 flex items-center gap-2"
                  >
                    Learn More
                    <ChevronRight className="w-4 h-4" />
                  </motion.button>
                </div>
                
                <div className={index % 2 === 1 ? 'lg:order-1' : ''}>
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.3 }}
                    className="relative overflow-hidden rounded-2xl shadow-xl"
                  >
                    <img
                      src={program.image}
                      alt={program.title}
                      className="w-full h-64 lg:h-80 object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      {/* Impact Section */}
      <section className="py-16 bg-gray-50">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              Collective Impact
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Together, our programs are creating measurable change across Nigeria
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { number: "50+", label: "Communities Reached", color: "from-blue-500 to-blue-600" },
              { number: "15,000+", label: "Families Impacted", color: "from-purple-500 to-purple-600" },
              { number: "25", label: "Schools Partnered", color: "from-teal-500 to-teal-600" },
              { number: "200+", label: "Volunteers Trained", color: "from-pink-500 to-pink-600" }
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-2xl p-6 shadow-lg text-center"
              >
                <div className={`text-4xl md:text-5xl font-bold bg-gradient-to-r ${stat.color} bg-clip-text text-transparent mb-2`}>
                  {stat.number}
                </div>
                <div className="text-gray-600 font-medium">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Get Involved in Our Programs
            </h2>
            <p className="text-xl mb-8 opacity-90 leading-relaxed">
              Whether through volunteering, partnerships, or funding, there are many ways 
              to support our programs and help us reach more communities across Nigeria.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.a
                href="/volunteer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white text-blue-600 px-8 py-3 rounded-full font-semibold hover:shadow-lg transition-all duration-300 flex items-center justify-center gap-2"
              >
                Volunteer With Us
                <ChevronRight className="w-4 h-4" />
              </motion.a>
              
              <motion.a
                href="/contact"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white/10 backdrop-blur-sm border-2 border-white/30 text-white px-8 py-3 rounded-full font-semibold hover:bg-white/20 transition-all duration-300 flex items-center justify-center gap-2"
              >
                Partner With Us
                <ChevronRight className="w-4 h-4" />
              </motion.a>
            </div>
          </motion.div>
        </Container>
      </section>

      <Footer />
    </div>
  );
}