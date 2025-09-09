"use client";
import { motion } from "framer-motion";
import { useState } from "react";
import { Calendar, User, ArrowRight, Clock, Tag } from "lucide-react";
import Navbar from "@/app/components/Navbar";
import Footer from "@/app/components/Footer";
import Container from "@/app/components/Container";
import SectionHeading from "@/app/components/SectionHeading";

export default function BlogPage() {
  const blogPosts = [
    {
      id: 1,
      title: "Transforming Communities Through Hygiene Education",
      excerpt: "Our latest program in Kano State has reached over 1,500 families with comprehensive hygiene education, leading to a 60% reduction in waterborne diseases.",
      content: "In the heart of Kano State, we launched our most ambitious hygiene education program to date. Working closely with local community leaders, we established 12 education centers where families learn essential hygiene practices...",
      author: "Fatima Jibril",
      date: "2024-08-25",
      readTime: "5 min read",
      category: "Impact Stories",
      image: "/1.jpg",
      featured: true
    },
    {
      id: 2,
      title: "Partnership Announcement: UNICEF Collaboration",
      excerpt: "We're excited to announce our new partnership with UNICEF to expand hygiene and sanitation programs across 5 additional Nigerian states.",
      content: "This groundbreaking partnership with UNICEF marks a significant milestone in our mission to advance SDG 6 across Nigeria. Together, we will reach an estimated 25,000 additional families...",
      author: "Muhammad Hassan",
      date: "2024-08-20",
      readTime: "3 min read",
      category: "Partnerships",
      image: "/3.jpg",
      featured: false
    },
    {
      id: 3,
      title: "World Water Day: Celebrating Clean Water Access",
      excerpt: "On World Water Day, we reflect on our journey to provide clean water and sanitation education to underserved communities across Nigeria.",
      content: "World Water Day reminds us of the critical importance of clean water and sanitation. This year, we've made significant strides in our mission, reaching 50+ communities...",
      author: "Aisha Abdullahi",
      date: "2024-08-15",
      readTime: "4 min read",
      category: "Awareness",
      image: "/5.jpg",
      featured: false
    },
    {
      id: 4,
      title: "Training 200 Community Health Volunteers",
      excerpt: "Our volunteer training program has successfully trained 200 community health volunteers who are now leading hygiene education in their communities.",
      content: "Community-led change is at the heart of sustainable development. Our comprehensive training program equips local volunteers with the knowledge and tools they need...",
      author: "Fatima Jibril",
      date: "2024-08-10",
      readTime: "6 min read",
      category: "Training",
      image: "/2.jpg",
      featured: false
    },
    {
      id: 5,
      title: "Emergency Response: Supporting Flood-Affected Communities",
      excerpt: "Our emergency response team quickly mobilized to provide hygiene supplies and sanitation support to communities affected by recent flooding.",
      content: "When natural disasters strike, maintaining proper hygiene becomes even more critical. Our emergency response protocols ensure we can quickly deploy resources...",
      author: "Muhammad Hassan",
      date: "2024-08-05",
      readTime: "4 min read",
      category: "Emergency Response",
      image: "/4.jpg",
      featured: false
    },
    {
      id: 6,
      title: "School Health Program Reaches 25 Educational Institutions",
      excerpt: "Our school-based hygiene programs have now been implemented in 25 schools, directly benefiting over 3,800 students across Nigeria.",
      content: "Education is the foundation of lasting change. Through our school health programs, we're not just teaching hygiene practices – we're building lifelong habits...",
      author: "Aisha Abdullahi",
      date: "2024-07-30",
      readTime: "5 min read",
      category: "Education",
      image: "/6.jpg",
      featured: false
    }
  ];

  const categories = [
    "All Posts",
    "Impact Stories",
    "Partnerships", 
    "Awareness",
    "Training",
    "Emergency Response",
    "Education"
  ];

  const [selectedCategory, setSelectedCategory] = useState("All Posts");
  const [selectedPost, setSelectedPost] = useState<typeof blogPosts[0] | null>(null);

  const filteredPosts = selectedCategory === "All Posts" 
    ? blogPosts 
    : blogPosts.filter(post => post.category === selectedCategory);

  const featuredPost = blogPosts.find(post => post.featured);
  const regularPosts = blogPosts.filter(post => !post.featured);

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
              News & Updates
            </h1>
            <p className="text-xl md:text-2xl max-w-3xl mx-auto leading-relaxed opacity-90">
              Stay informed about our latest programs, impact stories, partnerships, 
              and community transformations across Nigeria.
            </p>
          </motion.div>
        </Container>
      </section>

      {/* Featured Post */}
      {featuredPost && (
        <section className="py-16 bg-white">
          <Container>
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="max-w-4xl mx-auto"
            >
              <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl overflow-hidden shadow-xl">
                <div className="grid lg:grid-cols-2 gap-8 items-center">
                  <div className="p-8 lg:p-12">
                    <div className="flex items-center gap-2 mb-4">
                      <Tag className="w-4 h-4 text-blue-600" />
                      <span className="text-sm font-semibold text-blue-600 uppercase tracking-wide">
                        Featured Story
                      </span>
                    </div>
                    
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
                      {featuredPost.title}
                    </h2>
                    
                    <p className="text-gray-600 leading-relaxed mb-6 text-lg">
                      {featuredPost.excerpt}
                    </p>
                    
                    <div className="flex items-center gap-4 text-sm text-gray-500 mb-6">
                      <div className="flex items-center gap-1">
                        <User className="w-4 h-4" />
                        {featuredPost.author}
                      </div>
                      <div className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        {new Date(featuredPost.date).toLocaleDateString()}
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        {featuredPost.readTime}
                      </div>
                    </div>
                    
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setSelectedPost(featuredPost)}
                      className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-6 py-3 rounded-full font-semibold hover:shadow-lg transition-all duration-300 flex items-center gap-2"
                    >
                      Read Full Story
                      <ArrowRight className="w-4 h-4" />
                    </motion.button>
                  </div>
                  
                  <div className="h-64 lg:h-full">
                    <img
                      src={featuredPost.image}
                      alt={featuredPost.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </div>
            </motion.div>
          </Container>
        </section>
      )}

      {/* Category Filter */}
      <section className="py-8 bg-gray-50">
        <Container>
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((category, index) => (
              <motion.button
                key={category}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-full font-medium transition-all duration-300 ${
                  selectedCategory === category
                    ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg'
                    : 'bg-white text-gray-600 hover:bg-gray-100 shadow-md'
                }`}
              >
                {category}
              </motion.button>
            ))}
          </div>
        </Container>
      </section>

      {/* Blog Posts Grid */}
      <section className="py-16 bg-gray-50">
        <Container>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPosts.slice(1).map((post, index) => (
              <motion.article
                key={post.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden cursor-pointer"
                onClick={() => setSelectedPost(post)}
              >
                <div className="h-48 overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                  />
                </div>
                
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-xs font-semibold text-blue-600 bg-blue-50 px-2 py-1 rounded-full">
                      {post.category}
                    </span>
                  </div>
                  
                  <h3 className="text-xl font-bold text-gray-800 mb-3 line-clamp-2">
                    {post.title}
                  </h3>
                  
                  <p className="text-gray-600 mb-4 line-clamp-3">
                    {post.excerpt}
                  </p>
                  
                  <div className="flex items-center justify-between text-sm text-gray-500">
                    <div className="flex items-center gap-1">
                      <User className="w-3 h-3" />
                      {post.author}
                    </div>
                    <div className="flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      {new Date(post.date).toLocaleDateString()}
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </Container>
      </section>

      {/* Newsletter Signup */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-2xl mx-auto"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Stay Updated
            </h2>
            <p className="text-xl mb-8 opacity-90">
              Subscribe to our newsletter to receive the latest updates about our programs and impact stories.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 rounded-full text-gray-800 focus:outline-none focus:ring-2 focus:ring-white/50"
              />
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white text-blue-600 px-6 py-3 rounded-full font-semibold hover:shadow-lg transition-all duration-300"
              >
                Subscribe
              </motion.button>
            </div>
          </motion.div>
        </Container>
      </section>

      {/* Blog Post Modal */}
      {selectedPost && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedPost(null)}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="bg-white rounded-2xl max-w-4xl max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-64">
              <img
                src={selectedPost.image}
                alt={selectedPost.title}
                className="w-full h-full object-cover"
              />
              <button
                onClick={() => setSelectedPost(null)}
                className="absolute top-4 right-4 w-8 h-8 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-colors"
              >
                ×
              </button>
            </div>
            
            <div className="p-8">
              <div className="flex items-center gap-2 mb-4">
                <span className="text-sm font-semibold text-blue-600 bg-blue-50 px-3 py-1 rounded-full">
                  {selectedPost.category}
                </span>
              </div>
              
              <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
                {selectedPost.title}
              </h1>
              
              <div className="flex items-center gap-6 text-sm text-gray-500 mb-6">
                <div className="flex items-center gap-1">
                  <User className="w-4 h-4" />
                  {selectedPost.author}
                </div>
                <div className="flex items-center gap-1">
                  <Calendar className="w-4 h-4" />
                  {new Date(selectedPost.date).toLocaleDateString()}
                </div>
                <div className="flex items-center gap-1">
                  <Clock className="w-4 h-4" />
                  {selectedPost.readTime}
                </div>
              </div>
              
              <div className="prose prose-lg max-w-none">
                <p className="text-gray-600 leading-relaxed">
                  {selectedPost.content}
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}

      <Footer />
    </div>
  );
}
