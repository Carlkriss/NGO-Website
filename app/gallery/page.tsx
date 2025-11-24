"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Instagram, X, ChevronLeft, ChevronRight, ZoomIn } from "lucide-react";
import Navbar from "@/app/components/Navbar";
import Footer from "@/app/components/Footer";
import Container from "@/app/components/Container";
import Image from "next/image";

import img1 from "@/assets/1.jpg";
import img2 from "@/assets/2.jpg";
import img3 from "@/assets/3.jpg";
import img4 from "@/assets/4.jpg";
import img6 from "@/assets/6.jpg";
import img7 from "@/assets/7.jpg";
import img8 from "@/assets/8.jpg";
import img9 from "@/assets/9.jpg";
import img10 from "@/assets/10.jpg";
import img11 from "@/assets/11.jpg";

export default function GalleryPage() {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  const galleryImages = [
    { src: img1, alt: "Community outreach event" },
    { src: img2, alt: "Volunteers helping out" },
    { src: img3, alt: "Distribution of supplies" },
    { src: img4, alt: "Happy children" },
    { src: img6, alt: "Educational session" },
    { src: img7, alt: "Foundation activities" },
    { src: img8, alt: "Community support" },
    { src: img9, alt: "Empowerment program" },
    { src: img10, alt: "Health awareness" },
    { src: img11, alt: "Field work" },
  ];

  const openModal = (index: number) => setSelectedImage(index);
  const closeModal = () => setSelectedImage(null);
  const nextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedImage !== null) {
      setSelectedImage((selectedImage + 1) % galleryImages.length);
    }
  };
  const prevImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedImage !== null) {
      setSelectedImage(selectedImage === 0 ? galleryImages.length - 1 : selectedImage - 1);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Navbar />
      
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="relative py-20 bg-green-900 text-white overflow-hidden">
            <div className="absolute inset-0 bg-black/20 z-0"></div>
            <Container>
                <div className="relative z-10 text-center max-w-3xl mx-auto">
                    <motion.h1 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-4xl md:text-5xl font-bold mb-6"
                    >
                        Our Gallery
                    </motion.h1>
                    <motion.p 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-lg md:text-xl text-gray-100"
                    >
                        A glimpse into our journey of restoring dignity and hope.
                    </motion.p>
                </div>
            </Container>
        </section>

        <section className="py-16 md:py-24">
          <Container>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
              {galleryImages.map((image, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className={`group relative cursor-pointer overflow-hidden rounded-2xl shadow-lg aspect-[4/3] ${index === 0 ? 'md:col-span-2 md:aspect-[2/1]' : ''}`}
                  onClick={() => openModal(index)}
                >
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-300 flex items-center justify-center">
                    <ZoomIn className="text-white opacity-0 group-hover:opacity-100 transform scale-50 group-hover:scale-100 transition-all duration-300 w-10 h-10" />
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="mt-20 text-center"
            >
              <h3 className="text-2xl font-bold text-gray-800 mb-6">Want to see more?</h3>
              <a 
                href="https://www.instagram.com/fissieej_helpinghands?igsh=bGJndWR6bmpoemQ=" 
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-4 rounded-full font-bold text-lg shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group"
              >
                <Instagram className="w-6 h-6 group-hover:rotate-12 transition-transform" />
                Follow us on Instagram
              </a>
            </motion.div>
          </Container>
        </section>
      </main>

      {/* Lightbox Modal */}
      {selectedImage !== null && (
        <div 
            className="fixed inset-0 z-50 bg-black/95 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={closeModal}
        >
          <button 
            onClick={closeModal}
            className="absolute top-6 right-6 text-white/70 hover:text-white transition-colors"
          >
            <X className="w-8 h-8" />
          </button>

          <button 
            onClick={prevImage}
            className="absolute left-4 md:left-8 text-white/70 hover:text-white transition-colors p-2"
          >
            <ChevronLeft className="w-10 h-10" />
          </button>

          <div className="relative max-w-5xl max-h-[85vh] w-full h-full flex items-center justify-center" onClick={e => e.stopPropagation()}>
            <div className="relative w-full h-full">
                <Image
                    src={galleryImages[selectedImage].src}
                    alt={galleryImages[selectedImage].alt}
                    fill
                    className="object-contain"
                    priority
                />
            </div>
          </div>

          <button 
            onClick={nextImage}
            className="absolute right-4 md:right-8 text-white/70 hover:text-white transition-colors p-2"
          >
            <ChevronRight className="w-10 h-10" />
          </button>
          
          <div className="absolute bottom-6 left-0 right-0 text-center text-white/90 font-medium">
            {selectedImage + 1} / {galleryImages.length}
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}
