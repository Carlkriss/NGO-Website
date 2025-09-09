"use client";
import { motion } from "framer-motion";
import { useState } from "react";
import { X, ChevronLeft, ChevronRight, Camera, Heart, Users } from "lucide-react";
import Navbar from "@/app/components/Navbar";
import Footer from "@/app/components/Footer";
import Container from "@/app/components/Container";
import SectionHeading from "@/app/components/SectionHeading";

export default function GalleryPage() {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);
  const [selectedCategory, setSelectedCategory] = useState("all");

  const galleryImages = [
    {
      src: "/1.jpg",
      title: "Community Health Workshop",
      category: "education",
      description: "Women participating in hygiene education session in Kano community"
    },
    {
      src: "/2.jpg",
      title: "Hygiene Kit Distribution",
      category: "support",
      description: "Distributing essential hygiene supplies to widows and vulnerable families"
    },
    {
      src: "/3.jpg",
      title: "Children's Health Program",
      category: "education",
      description: "Teaching proper handwashing techniques to school children"
    },
    {
      src: "/4.jpg",
      title: "Community Outreach",
      category: "outreach",
      description: "Engaging with community leaders about sanitation practices"
    },
    {
      src: "/5.jpg",
      title: "Women Empowerment Session",
      category: "support",
      description: "Empowering women with health knowledge and resources"
    },
    {
      src: "/6.jpg",
      title: "Health Education Workshop",
      category: "education",
      description: "Interactive session on hygiene and sanitation awareness"
    },
    {
      src: "/7.jpg",
      title: "Community Partnership",
      category: "outreach",
      description: "Building partnerships with local community organizations"
    },
    {
      src: "/WhatsApp Image 2025-08-11 at 14.25.38_01db1bd0.jpg",
      title: "Field Program Implementation",
      category: "outreach",
      description: "On-ground implementation of hygiene awareness programs"
    },
    {
      src: "/WhatsApp Image 2025-08-11 at 14.25.42_273d33a4.jpg",
      title: "Community Gathering",
      category: "outreach",
      description: "Community members gathered for health education session"
    },
    {
      src: "/WhatsApp Image 2025-08-11 at 14.25.42_96a795a0.jpg",
      title: "Volunteer Training",
      category: "education",
      description: "Training community volunteers on hygiene education techniques"
    },
    {
      src: "/WhatsApp Image 2025-08-11 at 14.25.43_0631d9a4.jpg",
      title: "Family Support Program",
      category: "support",
      description: "Supporting families with essential hygiene resources"
    },
    {
      src: "/WhatsApp Image 2025-08-11 at 14.25.43_c994e1ec.jpg",
      title: "Health Awareness Campaign",
      category: "education",
      description: "Community-wide health and hygiene awareness campaign"
    }
    ];

  const categories = [
    { id: "all", name: "All Photos", icon: Camera },
    { id: "education", name: "Education", icon: Users },
    { id: "support", name: "Support", icon: Heart },
    { id: "outreach", name: "Outreach", icon: Users }
  ];

  const filteredImages = selectedCategory === "all" 
    ? galleryImages 
    : galleryImages.filter(img => img.category === selectedCategory);

  const openModal = (index: number) => {
    setSelectedImage(index);
  };

  const closeModal = () => {
    setSelectedImage(null);
  };

  const nextImage = () => {
    if (selectedImage !== null) {
      setSelectedImage((selectedImage + 1) % filteredImages.length);
    }
  };

  const prevImage = () => {
    if (selectedImage !== null) {
      setSelectedImage(selectedImage === 0 ? filteredImages.length - 1 : selectedImage - 1);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-purple-600 via-blue-600 to-teal-600 text-white">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Our Impact Gallery
            </h1>
            <p className="text-xl md:text-2xl max-w-3xl mx-auto leading-relaxed opacity-90">
              Witness the transformative power of our hygiene and sanitation programs 
              through these moments captured in communities across Nigeria.
            </p>
          </motion.div>
        </Container>
      </section>

      {/* Statistics Section */}
      <section className="py-16 bg-white">
        <Container>
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl p-6"
            >
              <div className="text-3xl font-bold text-blue-600 mb-2">10,000+</div>
              <div className="text-gray-600">Lives Impacted</div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="bg-gradient-to-br from-green-50 to-blue-50 rounded-2xl p-6"
            >
              <div className="text-3xl font-bold text-green-600 mb-2">50+</div>
              <div className="text-gray-600">Communities Served</div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-6"
            >
              <div className="text-3xl font-bold text-purple-600 mb-2">100+</div>
              <div className="text-gray-600">Programs Delivered</div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="bg-gradient-to-br from-orange-50 to-red-50 rounded-2xl p-6"
            >
              <div className="text-3xl font-bold text-orange-600 mb-2">5</div>
              <div className="text-gray-600">States Covered</div>
            </motion.div>
          </div>
        </Container>
      </section>

      {/* Filter Categories */}
      <section className="py-8 bg-gray-50">
        <Container>
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category, index) => (
              <motion.button
                key={category.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setSelectedCategory(category.id)}
                className={`flex items-center gap-2 px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                  selectedCategory === category.id
                    ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg'
                    : 'bg-white text-gray-600 hover:bg-gray-100 shadow-md'
                }`}
              >
                <category.icon className="w-4 h-4" />
                {category.name}
              </motion.button>
            ))}
          </div>
        </Container>
      </section>

      {/* Gallery Grid */}
      <section className="py-16 bg-gray-50">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <SectionHeading title="Moments of Impact" />
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Each image tells a story of transformation, hope, and positive change 
              in the communities we serve.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredImages.map((image, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                className="group cursor-pointer"
                onClick={() => openModal(index)}
              >
                <div className="relative overflow-hidden rounded-2xl bg-white shadow-lg hover:shadow-xl transition-all duration-300">
                  <img
                    src={image.src}
                    alt={image.title}
                    className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute bottom-0 left-0 right-0 p-4 text-white transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                    <h3 className="font-semibold text-lg mb-1">{image.title}</h3>
                    <p className="text-sm opacity-90">{image.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      {/* Modal */}
      {selectedImage !== null && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
          onClick={closeModal}
        >
          <div className="relative max-w-4xl max-h-full">
            <button
              onClick={closeModal}
              className="absolute top-4 right-4 z-10 w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
            
            <button
              onClick={prevImage}
              className="absolute left-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-colors"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            
            <button
              onClick={nextImage}
              className="absolute right-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-colors"
            >
              <ChevronRight className="w-6 h-6" />
            </button>

            <img
              src={filteredImages[selectedImage].src}
              alt={filteredImages[selectedImage].title}
              className="max-w-full max-h-[80vh] object-contain rounded-lg"
              onClick={(e) => e.stopPropagation()}
            />
            
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6 text-white rounded-b-lg">
              <h3 className="text-2xl font-bold mb-2">{filteredImages[selectedImage].title}</h3>
              <p className="text-lg opacity-90">{filteredImages[selectedImage].description}</p>
            </div>
          </div>
        </motion.div>
      )}

      <Footer />
    </div>
  );
}
