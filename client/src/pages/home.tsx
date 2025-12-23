import React from "react";
import { motion } from "framer-motion";
import { WoodenNav } from "@/components/layout/wooden-nav";
import { WoodenButton } from "@/components/ui/wooden-button";
import { WoodenCard } from "@/components/ui/wooden-card";
import { Leaf, MapPin, Waves, Wind, Phone, Mail, Clock } from "lucide-react";

// Assets - Real TEZA Photos
import heroImage from "@assets/img_1403~~64ef37a3544f8_1766526821176.jpg";
import poolImage from "@assets/img_0778~~64f6e2b83dd05_1766526821183.jpg";
import diningImage from "@assets/img_0506~~64f687f51e951_1766526821182.jpg";
import seafoodImage from "@assets/img_7817_1~~64f6e33ec5aa9_1766526821181.jpeg";
import signImage from "@assets/dsc_6105-2~~661d500e1223b_1766526821179.jpg";
import poolKidsImage from "@assets/img_0115~~64f5e78b6c72b_1766526821184.jpg";
import poolGuestsImage from "@assets/img_0778~~64f6e2b83dd05_1766526821183.jpg";
import poolLongImage from "@assets/156b9786-bad6-4bfd-9eda-0351b940d995~~661f642194ffb_1766526821177.jpeg";
import gardenPoolImage from "@assets/_mg_5173_edit~~663cce31a3c33_1766526821178.jpg";
import poolOverviewImage from "@assets/img_1590~~64f6cf031c825_1766526821175.jpg";
import signBannerImage from "@assets/dsc_6090~~661d501d5193d_1766526821178.jpg";
import toastImage from "@assets/img_0114~~64f5f0d68dad8_1766526821180.jpg";
import roughWood from "@assets/generated_images/rough_weathered_driftwood_texture.png";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#1a120b] text-amber-50 selection:bg-amber-900 selection:text-white overflow-x-hidden">
      <WoodenNav />

      {/* Hero Section */}
      <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
        {/* Parallax Background */}
        <div 
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: `url(${heroImage})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-[#1a120b]" />
        </div>

        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto space-y-6 sm:space-y-8 pt-16 sm:pt-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            <h2 className="text-sm sm:text-lg md:text-2xl font-body tracking-[0.3em] sm:tracking-[0.5em] text-amber-200 uppercase mb-2 sm:mb-4 text-shadow-lg">
              Serene Wooded Environment
            </h2>
            <h1 className="text-4xl sm:text-6xl md:text-8xl lg:text-9xl font-display font-black text-transparent bg-clip-text bg-gradient-to-b from-amber-200 to-amber-600 drop-shadow-2xl leading-tight text-center block">
              TEZA
            </h1>
            <p className="text-base sm:text-lg md:text-xl lg:text-2xl font-body text-amber-100/90 mt-4 sm:mt-6 max-w-2xl mx-auto leading-relaxed text-shadow-md px-2">
              Your Perfect Getaway at Bantayan Island, Cebu
              <br className="hidden sm:block"/>
              <span className="block sm:inline">Elegant Accommodations • Tranquil Surroundings • Exceptional Service</span>
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center mt-8 sm:mt-12 px-2"
          >
            <WoodenButton size="lg" variant="light" className="w-full sm:w-auto">
              Make a Reservation
            </WoodenButton>
            <WoodenButton size="lg" variant="dark" className="w-full sm:w-auto">
              Contact Us
            </WoodenButton>
          </motion.div>
        </div>
      </section>

      {/* Intro Section - Carved from Wood */}
      <section className="relative py-16 sm:py-20 md:py-24 px-4 sm:px-6 md:px-20 z-20 -mt-16 sm:-mt-20">
        <WoodenCard variant="rough" className="max-w-6xl mx-auto p-6 sm:p-8 md:p-16 shadow-2xl border border-white/5">
          <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
            <div className="space-y-4 sm:space-y-6">
              <div className="flex items-center gap-4 text-amber-400 mb-2">
                <Leaf className="w-5 sm:w-6 h-5 sm:h-6" />
                <span className="text-xs sm:text-sm tracking-widest uppercase">Serene Paradise</span>
              </div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-display text-amber-100 leading-tight">
                Elegant Accommodations in Nature's Embrace
              </h2>
              <p className="text-sm sm:text-base md:text-lg text-amber-200/80 leading-relaxed font-body">
                TEZA Resort is nestled in a serene, wooded environment on Bantayan Island. With elegant wooden interiors, an inviting swimming pool, and the finest dining experiences, we promise an unforgettable tropical escape where great service meets natural beauty.
              </p>
              <div className="pt-4 grid grid-cols-2 gap-6 sm:gap-8">
                <div>
                  <h4 className="text-2xl sm:text-3xl font-display text-amber-400">10</h4>
                  <p className="text-xs sm:text-sm uppercase tracking-wider text-amber-200/60 mt-1">Hours Pool Access</p>
                </div>
                <div>
                  <h4 className="text-2xl sm:text-3xl font-display text-amber-400">5★</h4>
                  <p className="text-xs sm:text-sm uppercase tracking-wider text-amber-200/60 mt-1">Service Rating</p>
                </div>
              </div>
            </div>
            <div className="relative h-60 sm:h-80 md:h-[400px] rounded-lg overflow-hidden shadow-carved group mt-6 md:mt-0">
               <img 
                src={poolImage} 
                alt="Luxury Pool" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-60" />
            </div>
          </div>
        </WoodenCard>
      </section>

      {/* Features Grid */}
      <section className="py-16 sm:py-20 md:py-24 px-4 sm:px-6 bg-[#120c07] relative overflow-hidden">
         {/* Background Texture Overlay */}
         <div 
            className="absolute inset-0 opacity-20 pointer-events-none mix-blend-overlay"
            style={{ backgroundImage: `url(${roughWood})` }}
         />
         
         {/* Decorative Background Elements - Hidden on mobile */}
         <motion.div className="hidden md:block absolute -top-20 -left-32 w-64 h-64 opacity-5 pointer-events-none" initial={{ rotate: 0 }} animate={{ rotate: 360 }} transition={{ duration: 60, repeat: Infinity, ease: "linear" }}>
           <WoodenCard variant="rough" className="w-full h-full" />
         </motion.div>
         <motion.div className="hidden md:block absolute -bottom-24 -right-32 w-80 h-80 opacity-5 pointer-events-none" initial={{ rotate: 0 }} animate={{ rotate: -360 }} transition={{ duration: 80, repeat: Infinity, ease: "linear" }}>
           <WoodenCard variant="smooth" className="w-full h-full" />
         </motion.div>
         
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-10 sm:mb-16 space-y-2 sm:space-y-4">
            <h3 className="text-amber-400 uppercase tracking-widest text-xs sm:text-sm font-bold">Discover</h3>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-display text-amber-50">The TEZA Experience</h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
            {[
              { title: "Crystal Pool", img: poolOverviewImage, desc: "Relax by our stunning swimming pool with easy access weekdays 10AM-8PM, weekends 10AM-10PM." },
              { title: "TEZA Bistro", img: seafoodImage, desc: "Savor fresh seafood specialties, international cuisine, and authentic Filipino dishes from our talented chefs." },
              { title: "Tropical Gardens", img: gardenPoolImage, desc: "Unwind in our lush, wooded environment with tranquility and natural beauty." }
            ].map((feature, i) => (
              <WoodenCard key={i} variant="smooth" className="group cursor-pointer hover:-translate-y-2 duration-300 overflow-hidden">
                <div className="h-40 sm:h-44 md:h-48 flex items-center justify-center bg-black/20 rounded-lg mb-4 sm:mb-6 overflow-hidden">
                  <img 
                    src={feature.img}
                    alt={feature.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                </div>
                <h3 className="text-lg sm:text-xl md:text-2xl font-display text-amber-100 mb-1 sm:mb-2">{feature.title}</h3>
                <p className="text-xs sm:text-sm md:text-base text-amber-200/70 font-body leading-relaxed">{feature.desc}</p>
              </WoodenCard>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-16 sm:py-20 md:py-24 px-4 sm:px-6 bg-[#1a120b] relative overflow-hidden">
         {/* Decorative Background Elements - Hidden on mobile */}
         <motion.div className="hidden md:block absolute top-1/4 -right-40 w-72 h-72 opacity-5 pointer-events-none" initial={{ y: 0 }} animate={{ y: 30 }} transition={{ duration: 4, repeat: Infinity, repeatType: "reverse" }}>
           <WoodenCard variant="smooth" className="w-full h-full rounded-full" />
         </motion.div>
         <motion.div className="hidden md:block absolute bottom-0 -left-32 w-80 h-80 opacity-5 pointer-events-none" initial={{ y: 0 }} animate={{ y: -30 }} transition={{ duration: 5, repeat: Infinity, repeatType: "reverse" }}>
           <WoodenCard variant="rough" className="w-full h-full" />
         </motion.div>
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-10 sm:mb-16 space-y-2 sm:space-y-4">
            <h3 className="text-amber-400 uppercase tracking-widest text-xs sm:text-sm font-bold">Explore</h3>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-display text-amber-50">Picture Perfect Moments</h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 md:gap-6">
            {[
              { img: poolLongImage, caption: "Olympic Pool" },
              { img: gardenPoolImage, caption: "Garden Retreat" },
              { img: poolKidsImage, caption: "Family Fun" },
              { img: diningImage, caption: "Dining Area" },
              { img: seafoodImage, caption: "Fresh Seafood" },
              { img: toastImage, caption: "Delicious Fare" },
              { img: poolOverviewImage, caption: "Resort Overview" },
              { img: poolGuestsImage, caption: "Relaxation" },
              { img: signBannerImage, caption: "Entrance Sign" }
            ].map((gallery, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.05 }}
                className="relative h-40 sm:h-52 md:h-64 rounded-lg overflow-hidden shadow-lg group cursor-pointer"
              >
                <img 
                  src={gallery.img}
                  alt={gallery.caption}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                  <p className="text-amber-100 text-xs sm:text-base md:text-lg font-display p-3 sm:p-6">{gallery.caption}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16 sm:py-20 md:py-24 px-4 sm:px-6 md:px-20 bg-[#120c07] relative overflow-hidden">
         {/* Background Texture Overlay */}
         <div 
            className="absolute inset-0 opacity-20 pointer-events-none mix-blend-overlay"
            style={{ backgroundImage: `url(${roughWood})` }}
         />
         
         {/* Decorative Background Elements - Hidden on mobile */}
         <motion.div className="hidden md:block absolute -top-20 -left-32 w-64 h-64 opacity-5 pointer-events-none" initial={{ rotate: 0 }} animate={{ rotate: 360 }} transition={{ duration: 60, repeat: Infinity, ease: "linear" }}>
           <WoodenCard variant="rough" className="w-full h-full" />
         </motion.div>
         <motion.div className="hidden md:block absolute -bottom-24 -right-32 w-80 h-80 opacity-5 pointer-events-none" initial={{ rotate: 0 }} animate={{ rotate: -360 }} transition={{ duration: 80, repeat: Infinity, ease: "linear" }}>
           <WoodenCard variant="smooth" className="w-full h-full" />
         </motion.div>
        <div className="max-w-4xl mx-auto relative z-10">
          <div className="text-center mb-12 sm:mb-16 space-y-2 sm:space-y-4">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-display text-amber-50">Get In Touch</h2>
            <p className="text-sm sm:text-base md:text-lg text-amber-200/70">We're here to help plan your perfect getaway</p>
          </div>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            <div className="flex flex-col items-center text-center space-y-2 sm:space-y-3">
              <Phone className="w-6 sm:w-7 md:w-8 h-6 sm:h-7 md:h-8 text-amber-400" />
              <h3 className="font-display text-amber-100 text-base sm:text-lg">Call Us</h3>
              <a href="tel:+639171608518" className="text-amber-300 hover:text-amber-200 transition text-sm sm:text-base break-all">+63 917 160 8518</a>
              <p className="text-xs sm:text-sm text-amber-200/50">Monday - Sunday, 8AM - 10PM</p>
            </div>
            
            <div className="flex flex-col items-center text-center space-y-2 sm:space-y-3">
              <Mail className="w-6 sm:w-7 md:w-8 h-6 sm:h-7 md:h-8 text-amber-400" />
              <h3 className="font-display text-amber-100 text-base sm:text-lg">Email</h3>
              <a href="mailto:tezaresort@gmail.com" className="text-amber-300 hover:text-amber-200 transition text-xs sm:text-sm break-all">tezaresort@gmail.com</a>
              <p className="text-xs sm:text-sm text-amber-200/50">Response within 24 hours</p>
            </div>
            
            <div className="flex flex-col items-center text-center space-y-2 sm:space-y-3">
              <MapPin className="w-6 sm:w-7 md:w-8 h-6 sm:h-7 md:h-8 text-amber-400" />
              <h3 className="font-display text-amber-100 text-base sm:text-lg">Location</h3>
              <p className="text-amber-300 text-xs sm:text-sm">Barangay Pooc, Santa Fe</p>
              <p className="text-xs sm:text-sm text-amber-200/50">Bantayan Island, Cebu, Philippines</p>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-[#0f0905] py-8 sm:py-10 md:py-12 border-t border-white/5 relative px-4">
        <div className="container mx-auto text-center space-y-4 sm:space-y-6 md:space-y-8">
           <h2 className="text-4xl sm:text-5xl md:text-6xl font-display text-amber-400/40 select-none">TEZA</h2>
           <p className="text-amber-500/40 text-xs sm:text-sm uppercase tracking-widest">Barangay Pooc, Santa Fe, Bantayan Island, Cebu</p>
           <p className="text-white/10 text-xs">© 2025 TEZA Resort. Your Perfect Getaway Awaits.</p>
        </div>
      </footer>
    </div>
  );
}
