"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ShoppingCart,
  Search,
  Menu,
  PhoneCall,
  ChevronRight,
  Clock,
  MapPin,
  Star,
  CheckCircle2,
  X,
} from "lucide-react";
import Link from "next/link";

export default function Home() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [cartCount, setCartCount] = useState(0);
  const [toastMessage, setToastMessage] = useState("");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const addToCart = (itemName: string) => {
    setCartCount(prev => prev + 1);
    setToastMessage(`Added ${itemName} to cart!`);
    setTimeout(() => setToastMessage(""), 3000);
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const categories = [
    { name: "Fruits & Vegetables", icon: "🍅", color: "bg-emerald-100 text-emerald-700" },
    { name: "Fish, Meat & Poultry", icon: "🥩", color: "bg-rose-100 text-rose-700" },
    { name: "Grocery", icon: "🛒", color: "bg-amber-100 text-amber-700" },
    { name: "Health & Wellness", icon: "🌿", color: "bg-teal-100 text-teal-700" },
    { name: "Baby", icon: "👶", color: "bg-blue-100 text-blue-700" },
    { name: "Catering", icon: "👨‍🍳", color: "bg-purple-100 text-purple-700" },
  ];

  const readyMeals = [
    { name: "Jollof Rice", image: "https://adesfoods.com/storage/meals/jollof-rice.jpg" },
    { name: "Efo Egusi", image: "https://adesfoods.com/storage/meals/effo-egusi.jpg" },
    { name: "Yam Porridge", image: "https://adesfoods.com/storage/meals/yam-porridge.webp" },
    { name: "Ewa Agoyin", image: "https://adesfoods.com/storage/meals/ewa-agoyin.jpg" },
  ];

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 font-sans selection:bg-[#B93D2C] selection:text-white">
      {/* Top Navigation Bar */}
      <nav
        className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? "bg-white shadow-md py-3" : "bg-white/80 backdrop-blur-md py-4"
          }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            {/* Logo area */}
            <div className="flex items-center gap-2">
              <a href="https://adesfoods.com">
                <img src="/logo.png" alt="Ades Foods Logo" className="h-10 w-auto" />
              </a>
            </div>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center space-x-8">
              <a href="https://adesfoods.com/our-products" className="font-medium hover:text-[#B93D2C] transition-colors">Categories</a>
              <a href="https://adesfoods.co.uk/" className="font-medium hover:text-[#B93D2C] transition-colors">Groceries</a>
              <a href="https://adesfoods.com/our-products" className="font-medium hover:text-[#B93D2C] transition-colors">Our Products</a>
              <a href="https://adesfoods.com/contact-us" className="font-medium hover:text-[#B93D2C] transition-colors">Contact</a>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-4">
              <div className="hidden lg:flex items-center bg-gray-100 rounded-full px-4 py-2 border border-transparent focus-within:border-[#B93D2C] focus-within:bg-white transition-all">
                <Search size={18} className="text-gray-400" />
                <input
                  type="text"
                  placeholder="Search in Groceries..."
                  className="bg-transparent border-none outline-none text-sm ml-2 w-48 placeholder-gray-400"
                />
              </div>
              <Link href="https://adesfoods.co.uk/view-cart" className="relative p-2 text-gray-700 hover:text-[#B93D2C] transition-colors">
                <ShoppingCart size={24} />
                {cartCount > 0 && (
                  <span className="absolute top-0 right-0 bg-[#B93D2C] text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-bold">
                    {cartCount}
                  </span>
                )}
              </Link>
              <button
                className="md:hidden p-2 text-gray-700 hover:text-[#B93D2C] transition-colors"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              >
                {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-white border-t border-gray-100 overflow-hidden"
            >
              <div className="px-4 py-6 space-y-4 flex flex-col">
                <a href="https://adesfoods.com/our-products" className="font-medium text-lg text-gray-800 hover:text-[#B93D2C] transition-colors">Categories</a>
                <a href="https://adesfoods.co.uk/" className="font-medium text-lg text-gray-800 hover:text-[#B93D2C] transition-colors">Groceries</a>
                <a href="https://adesfoods.com/our-products" className="font-medium text-lg text-gray-800 hover:text-[#B93D2C] transition-colors">Our Products</a>
                <a href="https://adesfoods.com/contact-us" className="font-medium text-lg text-gray-800 hover:text-[#B93D2C] transition-colors">Contact</a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 overflow-hidden">
        {/* Background Decorative Elements */}
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-[40rem] h-[40rem] rounded-full bg-gradient-to-br from-[#B93D2C]/10 to-orange-400/10 blur-3xl -z-10" />
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-[30rem] h-[30rem] rounded-full bg-gradient-to-tr from-yellow-400/10 to-[#B93D2C]/10 blur-3xl -z-10" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-100 text-orange-700 text-sm font-semibold mb-6">
                <Clock size={16} />
                Now Open Later in Thamesmead
              </div>
              <h1 className="text-5xl lg:text-7xl font-black leading-[1.1] tracking-tight text-gray-900 mb-6">
                Premium African & <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#B93D2C] to-orange-500">
                  Caribbean Foods
                </span>
              </h1>
              <p className="text-lg text-gray-600 mb-8 max-w-lg leading-relaxed">
                Discover the finest, authentic ingredients and ready-to-eat meals delivered right to your doorstep. Taste home, every day.
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <Link href="https://adesfoods.co.uk/" className="bg-[#B93D2C] hover:bg-[#9a3123] text-white px-8 py-4 rounded-full font-bold text-lg transition-transform hover:scale-105 active:scale-95 shadow-xl shadow-[#B93D2C]/30 flex items-center gap-2">
                  Shop Online <ChevronRight size={20} />
                </Link>
                <Link href="https://adesfoods.com/contact-us" className="bg-white hover:bg-gray-50 text-gray-800 px-8 py-4 rounded-full font-bold text-lg transition-transform hover:scale-105 active:scale-95 shadow-lg border border-gray-100 flex items-center gap-2">
                  <PhoneCall size={20} className="text-[#B93D2C]" />
                  Contact Us
                </Link>
              </div>

              <div className="mt-10 flex items-center gap-6">
                <div className="flex -space-x-3">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-gray-200 flex items-center justify-center overflow-hidden">
                      <img src={`https://i.pravatar.cc/100?img=${i + 10}`} alt="User" />
                    </div>
                  ))}
                </div>
                <div>
                  <div className="flex items-center text-amber-500 text-sm">
                    {[1, 2, 3, 4, 5].map((i) => <Star key={i} size={16} fill="currentColor" />)}
                  </div>
                  <p className="text-sm font-medium text-gray-600 mt-1">Trusted by 10,000+ customers</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="relative"
            >
              <div className="relative rounded-3xl overflow-hidden aspect-[4/3] shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80"
                  alt="Fresh Groceries"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-4 flex items-center gap-4 shadow-lg">
                    <div className="bg-green-100 p-3 rounded-full text-green-600">
                      <CheckCircle2 size={24} />
                    </div>
                    <div>
                      <p className="font-bold text-gray-900">Freshness Guaranteed</p>
                      <p className="text-sm text-gray-600">Highest quality produce daily</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating element */}
              <motion.div
                animate={{ y: [-10, 10, -10] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-6 -right-6 bg-white p-4 rounded-2xl shadow-xl border border-gray-100 hidden md:block"
              >
                <p className="text-xs text-gray-500 font-semibold mb-1">PROMO ENDING</p>
                <p className="font-bold text-lg text-[#B93D2C]">Free Delivery!</p>
                <p className="text-sm text-gray-600">On orders over £120</p>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-black text-gray-900 mb-4">Shop by Category</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">Everything you need to create the perfect African or Caribbean dish at home.</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {categories.map((category, idx) => (
              <motion.a
                href="https://adesfoods.com/our-products"
                key={category.name}
                whileHover={{ y: -5, scale: 1.02 }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="group flex flex-col items-center p-6 rounded-2xl bg-gray-50 hover:bg-white hover:shadow-xl transition-all border border-gray-100 cursor-pointer"
              >
                <div className={`w-16 h-16 rounded-2xl flex items-center justify-center text-3xl mb-4 transition-transform group-hover:scale-110 group-hover:rotate-3 ${category.color}`}>
                  {category.icon}
                </div>
                <h3 className="font-bold text-gray-800 text-center text-sm leading-tight group-hover:text-[#B93D2C] transition-colors">{category.name}</h3>
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      {/* Ready Meals Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-black text-gray-900 mb-4">Ready to Eat Meals</h2>
              <p className="text-lg text-gray-600">Authentic recipes, prepared fresh daily.</p>
            </div>
            <button className="hidden md:flex text-[#B93D2C] font-bold items-center gap-1 hover:gap-2 transition-all">
              View All Meals <ChevronRight size={20} />
            </button>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {readyMeals.map((meal, idx) => (
              <motion.div
                key={meal.name}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-xl transition-shadow group"
              >
                <div className="relative h-48 overflow-hidden">
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors z-10" />
                  <img
                    src={meal.image}
                    alt={meal.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&q=80&w=400";
                    }}
                  />
                  <div className="absolute top-4 right-4 z-20">
                    <span className="bg-white text-gray-900 text-xs font-bold px-3 py-1 rounded-full shadow-lg">Hot & Fresh</span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{meal.name}</h3>
                  <div className="flex justify-between items-center mt-4">
                    <button
                      onClick={() => addToCart(meal.name)}
                      className="text-[#B93D2C] font-bold hover:underline flex items-center text-sm"
                    >
                      Add to cart
                    </button>
                    <div
                      onClick={() => addToCart(meal.name)}
                      className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 hover:bg-[#B93D2C] hover:text-white transition-colors cursor-pointer"
                    >
                      <ShoppingCart size={16} />
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-16 border-t-8 border-[#B93D2C]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-12">
            <div className="col-span-1 md:col-span-1">
              <div className="flex items-center gap-2 mb-6">
                <a href="https://adesfoods.com">
                  <img src="/logo.png" alt="Ades Foods Logo" className="h-10 w-auto" />
                </a>
              </div>
              <p className="text-sm text-gray-400 mb-6">
                Your premier destination for authentic African and Caribbean foods in the UK. Bringing the taste of home to your doorstep.
              </p>
              <div className="flex gap-4">
                {/* Social icons placeholders */}
                <div className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-[#B93D2C] transition-colors cursor-pointer text-white">f</div>
                <div className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-[#B93D2C] transition-colors cursor-pointer text-white">t</div>
                <div className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-[#B93D2C] transition-colors cursor-pointer text-white">in</div>
              </div>
            </div>

            <div>
              <h4 className="text-white font-bold mb-6 text-lg">Quick Links</h4>
              <ul className="space-y-3 text-sm">
                <li><a href="https://adesfoods.com/about-us" className="hover:text-[#B93D2C] transition-colors">About Us</a></li>
                <li><a href="https://adesfoods.com/our-products" className="hover:text-[#B93D2C] transition-colors">Our Products</a></li>
                <li><a href="https://adesfoods.com/career" className="hover:text-[#B93D2C] transition-colors">Careers</a></li>
                <li><a href="https://adesfoods.com/contact-us" className="hover:text-[#B93D2C] transition-colors">Contact Us</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-bold mb-6 text-lg">Information</h4>
              <ul className="space-y-3 text-sm">
                <li><a href="https://adesfoods.com" className="hover:text-[#B93D2C] transition-colors">Delivery Information</a></li>
                <li><a href="https://adesfoods.com" className="hover:text-[#B93D2C] transition-colors">Privacy Policy</a></li>
                <li><a href="https://adesfoods.com" className="hover:text-[#B93D2C] transition-colors">Terms & Conditions</a></li>
                <li><a href="https://adesfoods.com/opening-hours" className="hover:text-[#B93D2C] transition-colors">Opening Hours</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-bold mb-6 text-lg">Visit Us</h4>
              <ul className="space-y-4 text-sm">
                <li className="flex items-start gap-3">
                  <MapPin size={18} className="text-[#B93D2C] mt-1 shrink-0" />
                  <span>Ades Foods HQ<br />Thamesmead, London</span>
                </li>
                <li className="flex items-start gap-3">
                  <Clock size={18} className="text-[#B93D2C] mt-1 shrink-0" />
                  <span>Mon - Sat: 7 AM - 11 PM<br />Sun: 11 AM - 5 PM</span>
                </li>
                <li className="flex items-start gap-3">
                  <PhoneCall size={18} className="text-[#B93D2C] mt-1 shrink-0" />
                  <span>+44 (0) 20 1234 5678</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-16 pt-8 border-t border-gray-800 text-center text-sm text-gray-500 flex flex-col md:flex-row justify-between items-center">
            <p>&copy; {new Date().getFullYear()} Ades Foods. All rights reserved.</p>
            <p className="mt-2 md:mt-0">Premium African & Caribbean Foods</p>
          </div>
        </div>
      </footer>

      {/* Toast Notification */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.3 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.5, transition: { duration: 0.2 } }}
            className="fixed top-17 right-1 bg-[#B93D2C] text-white px-6 py-3 rounded-full shadow-2xl font-bold z-50 flex items-center gap-2"
          >
            <CheckCircle2 size={20} />
            {toastMessage}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
