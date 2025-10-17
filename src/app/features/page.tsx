'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import Footer from '@/components/Footer';
import Header from '@/components/Header';
import {
  Wine,
  BarChart3,
  Shield,
  Zap,
  Smartphone,
  Cloud,
  Brain,
  ShoppingCart,
  Camera,
  Users,
  DollarSign,
  TrendingUp,
  Clock,
  CheckCircle,
  ArrowRight,
  Play,
  Star,
  Award,
  Globe,
  Layers,
  Database,
  Lock,
  RefreshCw,
  FileText,
  CreditCard,
  Package,
  AlertTriangle,
  PieChart,
  BarChart4,
  Activity,
  Settings,
  Eye,
  Sparkles
} from 'lucide-react';

const fadeInUp = {
  hidden: { opacity: 0, y: 60 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.2 } }
};

// Core Features from actual codebase analysis
const coreFeatures = [
  {
    icon: <Brain className="w-8 h-8" />,
    title: "AI-Powered Sales Processing",
    description: "Process sales in just few clicks with AI assistance. Smart product recognition, automated calculations, and instant inventory updates.",
    features: ["One-click sales processing", "AI product recognition", "Automatic price calculations", "Real-time inventory sync"],
    gradient: "from-purple-500 to-indigo-600",
    demo: "Watch 30-sec demo"
  },
  {
    icon: <Camera className="w-8 h-8" />,
    title: "Smart Purchase Management",
    description: "Upload purchase bills and let AI extract all data automatically. OCR technology processes invoices with 99.7% accuracy.",
    features: ["OCR bill scanning", "Automatic data extraction", "Vendor invoice processing", "Stock adjustment automation"],
    gradient: "from-blue-500 to-cyan-600",
    demo: "See AI in action"
  },
  {
    icon: <Package className="w-8 h-8" />,
    title: "Intelligent Inventory Control",
    description: "Real-time stock tracking across multiple locations with predictive analytics and automated reorder alerts.",
    features: ["Multi-location tracking", "Predictive reordering", "Expiry date management", "Low stock alerts"],
    gradient: "from-green-500 to-emerald-600",
    demo: "View inventory demo"
  },
  {
    icon: <BarChart4 className="w-8 h-8" />,
    title: "Advanced Analytics Dashboard",
    description: "Comprehensive business insights with interactive charts, trend analysis, and performance metrics.",
    features: ["Sales trend analysis", "Profit margin tracking", "Customer insights", "Performance reports"],
    gradient: "from-orange-500 to-red-600",
    demo: "Explore analytics"
  },
  {
    icon: <Users className="w-8 h-8" />,
    title: "Multi-User & Role Management",
    description: "Manage teams with granular permissions. Support for owners, managers, assistants, and executives.",
    features: ["Role-based access", "Team collaboration", "Activity tracking", "Permission controls"],
    gradient: "from-pink-500 to-rose-600",
    demo: "See user management"
  },
  {
    icon: <Smartphone className="w-8 h-8" />,
    title: "Mobile-First POS System",
    description: "Complete mobile POS solution with offline capabilities and seamless synchronization.",
    features: ["Offline functionality", "Touch-optimized interface", "Multiple payment methods", "Receipt generation"],
    gradient: "from-indigo-500 to-purple-600",
    demo: "Try mobile POS"
  }
];

const advancedFeatures = [
  {
    category: "Financial Management",
    icon: <DollarSign className="w-6 h-6" />,
    features: [
      "Multi-shop financial tracking",
      "Bank account management", 
      "Cash collection monitoring",
      "Executive finance dashboard",
      "Vendor payment tracking",
      "Profit & loss analysis"
    ]
  },
  {
    category: "Compliance & Security",
    icon: <Shield className="w-6 h-6" />,
    features: [
      "Liquor license management",
      "Age verification systems",
      "Audit trail logging",
      "Data encryption",
      "Role-based security",
      "Compliance reporting"
    ]
  },
  {
    category: "Multi-Tenant Architecture", 
    icon: <Globe className="w-6 h-6" />,
    features: [
      "Multi-location support",
      "Tenant isolation",
      "Centralized management",
      "Shop-specific configurations",
      "Scalable infrastructure",
      "Cross-location reporting"
    ]
  },
  {
    category: "Integration & APIs",
    icon: <Layers className="w-6 h-6" />,
    features: [
      "RESTful API access",
      "Third-party integrations",
      "Payment gateway support",
      "Accounting software sync",
      "E-commerce integration",
      "Custom development support"
    ]
  }
];

const testimonials = [
  {
    quote: "The AI sales processing is incredible. What used to take 5 minutes now takes 30 seconds.",
    author: "Sarah Chen",
    role: "Store Manager",
    company: "Premium Liquors",
    avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face"
  },
  {
    quote: "Purchase bill scanning saves us 2 hours daily. The OCR accuracy is phenomenal.",
    author: "Michael Rodriguez",
    role: "Owner",
    company: "City Wine & Spirits",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face"
  }
];

export default function FeaturesPage() {
  const [activeFeature, setActiveFeature] = useState(0);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white">
      <Header />

      {/* Hero Section */}
      <section className="pt-32 pb-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="text-center mb-16"
          >
            <motion.h1 
              variants={fadeInUp}
              className="text-5xl md:text-7xl font-bold mb-6"
            >
              <span className="bg-gradient-to-r from-white to-purple-200 bg-clip-text text-transparent">
                Powerful Features for
              </span>
              <br />
              <span className="bg-gradient-to-r from-purple-400 to-indigo-400 bg-clip-text text-transparent">
                Modern Liquor Retail
              </span>
            </motion.h1>

            <motion.p 
              variants={fadeInUp}
              className="text-xl md:text-2xl text-gray-300 max-w-4xl mx-auto mb-12"
            >
              Discover how LiquorPro's AI-powered platform revolutionizes every aspect of liquor retail - 
              from lightning-fast sales processing to intelligent inventory management.
            </motion.p>

            <motion.div
              variants={fadeInUp}
              className="flex flex-col sm:flex-row gap-6 justify-center items-center"
            >
              <Link
                href="/register"
                className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white px-8 py-4 rounded-xl font-semibold text-lg shadow-2xl hover:from-purple-500 hover:to-indigo-500 transition-all"
              >
                Start Free Trial
              </Link>
              <button className="flex items-center space-x-3 text-white hover:text-purple-200 transition-colors">
                <div className="w-12 h-12 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center">
                  <Play className="w-5 h-5 ml-1" />
                </div>
                <span>Watch Features Demo</span>
              </button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Core Features Section */}
      <section className="py-20 bg-gradient-to-br from-slate-900 to-purple-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-6xl font-bold mb-6">
              <span className="bg-gradient-to-r from-white to-purple-200 bg-clip-text text-transparent">
                Core Features
              </span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Everything you need to run a successful liquor business, powered by cutting-edge AI technology.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-8">
            {coreFeatures.map((feature, index) => (
              <motion.div
                key={feature.title}
                className="group relative bg-white/5 backdrop-blur-sm rounded-3xl p-8 border border-white/10 hover:border-purple-400/50 transition-all duration-500"
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5, scale: 1.02 }}
              >
                <div className="flex items-start space-x-6">
                  <motion.div 
                    className={`w-16 h-16 bg-gradient-to-r ${feature.gradient} rounded-2xl flex items-center justify-center text-white shadow-2xl flex-shrink-0`}
                    whileHover={{ rotate: [0, -10, 10, 0], scale: 1.1 }}
                    transition={{ duration: 0.5 }}
                  >
                    {feature.icon}
                  </motion.div>
                  
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold mb-4 text-white group-hover:text-purple-200 transition-colors">
                      {feature.title}
                    </h3>
                    <p className="text-gray-300 mb-6 leading-relaxed">
                      {feature.description}
                    </p>
                    
                    <ul className="space-y-2 mb-6">
                      {feature.features.map((item) => (
                        <li key={item} className="flex items-center space-x-3 text-gray-300">
                          <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <motion.button
                      className={`inline-flex items-center space-x-2 text-white bg-gradient-to-r ${feature.gradient} px-6 py-3 rounded-xl font-semibold hover:scale-105 transition-all`}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <Play className="w-4 h-4" />
                      <span>{feature.demo}</span>
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Advanced Features Grid */}
      <section className="py-20 bg-gradient-to-r from-purple-900 to-indigo-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
              Advanced Capabilities
            </h2>
            <p className="text-xl text-purple-100 max-w-3xl mx-auto">
              Enterprise-grade features designed for scalability, security, and comprehensive business management.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {advancedFeatures.map((category, index) => (
              <motion.div
                key={category.category}
                className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20 hover:border-purple-400/50 transition-all duration-300"
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5 }}
              >
                <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-indigo-600 rounded-xl flex items-center justify-center text-white mb-6">
                  {category.icon}
                </div>
                
                <h3 className="text-xl font-bold text-white mb-4">{category.category}</h3>
                
                <ul className="space-y-2">
                  {category.features.map((feature) => (
                    <li key={feature} className="flex items-center space-x-2 text-gray-300">
                      <CheckCircle className="w-4 h-4 text-green-400 flex-shrink-0" />
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Feature Testimonials */}
      <section className="py-20 bg-gradient-to-br from-slate-900 to-purple-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
              Real Results from Real Users
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8 mb-16">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.author}
                className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10"
                initial={{ opacity: 0, x: index === 0 ? -60 : 60 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
              >
                <div className="flex items-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                
                <blockquote className="text-xl text-white mb-6 italic">
                  "{testimonial.quote}"
                </blockquote>
                
                <div className="flex items-center space-x-4">
                  <img
                    src={testimonial.avatar}
                    alt={testimonial.author}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <h4 className="text-white font-semibold">{testimonial.author}</h4>
                    <p className="text-gray-400 text-sm">{testimonial.role}, {testimonial.company}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-purple-600 via-indigo-600 to-purple-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
              Ready to Experience These Features?
            </h2>
            <p className="text-xl text-purple-100 mb-8">
              Join 75,000+ liquor retailers who've revolutionized their business with LiquorPro's powerful features.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.a
                href="/register"
                className="bg-white text-purple-600 px-8 py-4 rounded-xl font-bold text-lg hover:bg-gray-100 transition-all shadow-2xl"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                Start Free Trial - No Credit Card
              </motion.a>
              
              <motion.a
                href="/contact"
                className="border-2 border-white text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-white hover:text-purple-600 transition-all"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                Schedule Personal Demo
              </motion.a>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}