'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Phone,
  Mail,
  MapPin,
  Clock,
  MessageCircle,
  Send,
  CheckCircle,
  Sparkles,
  Headphones,
  Calendar,
  Users,
  Zap,
  ArrowRight,
  Bot,
  Shield
} from 'lucide-react';
import Footer from '@/components/Footer';
import Header from '@/components/Header';

const contactMethods = [
  {
    icon: <Phone className="w-8 h-8" />,
    title: 'Call Us',
    description: 'Speak with our experts',
    details: '+1 (555) LIQUOR-PRO',
    action: 'Call Now',
    gradient: 'from-green-500 to-emerald-500',
    availability: 'Mon-Fri 9AM-6PM PST'
  },
  {
    icon: <Mail className="w-8 h-8" />,
    title: 'Email Support',
    description: 'Get detailed assistance',
    details: 'support@liquorpro.com',
    action: 'Send Email',
    gradient: 'from-blue-500 to-cyan-500',
    availability: '24/7 Response within 2 hours'
  },
  {
    icon: <Bot className="w-8 h-8" />,
    title: 'AI Chat',
    description: 'Instant intelligent support',
    details: 'Chat with our AI assistant',
    action: 'Start Chat',
    gradient: 'from-purple-500 to-indigo-500',
    availability: 'Available 24/7 instantly'
  },
  {
    icon: <Calendar className="w-8 h-8" />,
    title: 'Schedule Demo',
    description: 'Personalized walkthrough',
    details: 'Book a live demo session',
    action: 'Book Demo',
    gradient: 'from-amber-500 to-orange-500',
    availability: 'Flexible scheduling'
  }
];

const features = [
  {
    icon: <Zap className="w-6 h-6" />,
    title: 'Instant Responses',
    description: 'AI-powered support provides immediate answers'
  },
  {
    icon: <Shield className="w-6 h-6" />,
    title: 'Expert Guidance',
    description: 'Industry specialists help optimize your setup'
  },
  {
    icon: <Users className="w-6 h-6" />,
    title: 'Dedicated Success',
    description: 'Personal account managers for Enterprise customers'
  }
];

export default function ContactPage() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    company: '',
    phone: '',
    businessSize: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 5000);
    }, 2000);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white overflow-hidden">
      <Header />
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-indigo-500 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
        <div className="absolute top-40 left-40 w-80 h-80 bg-pink-500 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-4000"></div>
      </div>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center justify-center space-x-2 mb-6">
              <motion.div 
                className="w-3 h-3 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full"
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
              <span className="text-purple-300 text-sm font-medium tracking-wider uppercase">Expert Support</span>
              <motion.div 
                className="w-3 h-3 bg-gradient-to-r from-indigo-400 to-purple-400 rounded-full"
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity, delay: 1 }}
              />
            </div>
            
            <h1 className="text-5xl md:text-7xl font-black mb-6 leading-tight">
              <span className="bg-gradient-to-r from-white via-purple-100 to-indigo-100 bg-clip-text text-transparent">
                Get
              </span>
              <span className="bg-gradient-to-r from-purple-400 to-indigo-400 bg-clip-text text-transparent">
                {" AI-Powered "}
              </span>
              <br />
              <span className="bg-gradient-to-r from-white via-purple-100 to-indigo-100 bg-clip-text text-transparent">
                Support
              </span>
            </h1>
            
            <p className="text-xl text-gray-300 max-w-4xl mx-auto mb-8 leading-relaxed">
              Experience the future of customer support with <span className="text-purple-300 font-semibold">AI-powered assistance</span>, 
              expert consultation, and personalized demos tailored to transform your liquor business.
            </p>

            <motion.div
              className="flex flex-wrap justify-center gap-6 text-sm text-purple-300"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              {features.map((feature, index) => (
                <div key={index} className="flex items-center space-x-2">
                  {feature.icon}
                  <span>{feature.title}</span>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Contact Methods and Form Section */}
      <section className="relative py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Contact Methods */}
          <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-6 mb-20">
            {contactMethods.map((method, index) => (
              <motion.div
                key={index}
                className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:border-purple-400/30 transition-all duration-500 text-center"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10, scale: 1.02 }}
              >
                <div className={`inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r ${method.gradient} rounded-2xl text-white mb-4 shadow-lg`}>
                  {method.icon}
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{method.title}</h3>
                <p className="text-gray-400 mb-4">{method.description}</p>
                <p className="text-purple-300 font-semibold mb-4">{method.details}</p>
                <div className="text-xs text-gray-500 mb-4">{method.availability}</div>
                <motion.button
                  className={`w-full bg-gradient-to-r ${method.gradient} text-white px-4 py-2 rounded-xl font-semibold hover:shadow-lg transition-all duration-300`}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  {method.action}
                </motion.button>
              </motion.div>
            ))}
          </div>

          <div className="grid lg:grid-cols-2 gap-16">
            {/* Contact Form */}
            <motion.div
              className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="flex items-center space-x-3 mb-6">
                <MessageCircle className="w-8 h-8 text-purple-400" />
                <h2 className="text-3xl font-bold text-white">Send us a message</h2>
              </div>
              
              {showSuccess && (
                <motion.div
                  className="bg-green-500/20 border border-green-400/30 rounded-xl p-4 mb-6 flex items-center space-x-3"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                >
                  <CheckCircle className="w-6 h-6 text-green-400" />
                  <span className="text-green-400">Message sent successfully! We'll get back to you soon.</span>
                </motion.div>
              )}
              
              <form className="space-y-6" onSubmit={handleSubmit}>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="firstName" className="block text-sm font-medium text-gray-300 mb-2">First Name *</label>
                    <input
                      type="text"
                      id="firstName"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="lastName" className="block text-sm font-medium text-gray-300 mb-2">Last Name *</label>
                    <input
                      type="text"
                      id="lastName"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                      required
                    />
                  </div>
                </div>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">Email *</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-gray-300 mb-2">Phone</label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                    />
                  </div>
                </div>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="company" className="block text-sm font-medium text-gray-300 mb-2">Company</label>
                    <input
                      type="text"
                      id="company"
                      name="company"
                      value={formData.company}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                    />
                  </div>
                  <div>
                    <label htmlFor="businessSize" className="block text-sm font-medium text-gray-300 mb-2">Business Size</label>
                    <select
                      id="businessSize"
                      name="businessSize"
                      value={formData.businessSize}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                    >
                      <option value="" className="bg-gray-800">Select size</option>
                      <option value="single" className="bg-gray-800">Single Location</option>
                      <option value="small" className="bg-gray-800">2-5 Locations</option>
                      <option value="medium" className="bg-gray-800">6-20 Locations</option>
                      <option value="large" className="bg-gray-800">20+ Locations</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-2">Message *</label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    value={formData.message}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all resize-none"
                    placeholder="Tell us about your business needs..."
                    required
                  ></textarea>
                </div>
                <motion.button
                  type="submit"
                  disabled={isSubmitting}
                  className={`w-full bg-gradient-to-r from-purple-600 to-indigo-600 text-white px-8 py-4 rounded-xl font-bold hover:from-purple-500 hover:to-indigo-500 transition-all duration-300 flex items-center justify-center space-x-2 ${
                    isSubmitting ? 'opacity-50 cursor-not-allowed' : ''
                  }`}
                  whileHover={!isSubmitting ? { scale: 1.02 } : {}}
                  whileTap={!isSubmitting ? { scale: 0.98 } : {}}
                >
                  {isSubmitting ? (
                    <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-white"></div>
                  ) : (
                    <>
                      <Send className="w-5 h-5" />
                      <span>Send Message</span>
                    </>
                  )}
                </motion.button>
              </form>
            </motion.div>

            {/* Contact Information & Additional Info */}
            <motion.div
              className="space-y-8"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10">
                <div className="flex items-center space-x-3 mb-6">
                  <Headphones className="w-8 h-8 text-purple-400" />
                  <h3 className="text-2xl font-bold text-white">Direct Contact</h3>
                </div>
                <div className="space-y-6">
                  <div className="flex items-start space-x-4 p-4 rounded-xl bg-white/5 border border-white/10">
                    <Phone className="w-6 h-6 text-green-400 mt-1" />
                    <div>
                      <div className="text-white font-semibold">Phone Support</div>
                      <div className="text-purple-300 font-medium">+1 (555) LIQUOR-PRO</div>
                      <div className="text-gray-400 text-sm">Mon-Fri 9AM-6PM PST</div>
                    </div>
                  </div>
                  <div className="flex items-start space-x-4 p-4 rounded-xl bg-white/5 border border-white/10">
                    <Mail className="w-6 h-6 text-blue-400 mt-1" />
                    <div>
                      <div className="text-white font-semibold">Email Support</div>
                      <div className="text-purple-300 font-medium">support@liquorpro.com</div>
                      <div className="text-gray-400 text-sm">24/7 Response within 2 hours</div>
                    </div>
                  </div>
                  <div className="flex items-start space-x-4 p-4 rounded-xl bg-white/5 border border-white/10">
                    <MapPin className="w-6 h-6 text-amber-400 mt-1" />
                    <div>
                      <div className="text-white font-semibold">Headquarters</div>
                      <div className="text-purple-300 font-medium">123 Business Ave</div>
                      <div className="text-purple-300 font-medium">San Francisco, CA 94105</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10">
                <div className="flex items-center space-x-3 mb-6">
                  <Clock className="w-8 h-8 text-purple-400" />
                  <h3 className="text-2xl font-bold text-white">Support Hours</h3>
                </div>
                <div className="space-y-4">
                  <div className="flex justify-between items-center p-3 rounded-lg bg-white/5">
                    <span className="text-gray-300">Monday - Friday</span>
                    <span className="text-green-400 font-semibold">9:00 AM - 6:00 PM PST</span>
                  </div>
                  <div className="flex justify-between items-center p-3 rounded-lg bg-white/5">
                    <span className="text-gray-300">Saturday</span>
                    <span className="text-blue-400 font-semibold">10:00 AM - 4:00 PM PST</span>
                  </div>
                  <div className="flex justify-between items-center p-3 rounded-lg bg-white/5">
                    <span className="text-gray-300">Sunday</span>
                    <span className="text-gray-500">AI Support Only</span>
                  </div>
                  <div className="flex justify-between items-center p-3 rounded-lg bg-gradient-to-r from-purple-600/20 to-indigo-600/20 border border-purple-400/30">
                    <span className="text-white font-semibold flex items-center space-x-2">
                      <Bot className="w-5 h-5" />
                      <span>AI Assistant</span>
                    </span>
                    <span className="text-purple-300 font-semibold">24/7 Available</span>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-r from-purple-600/20 to-indigo-600/20 backdrop-blur-sm rounded-2xl p-8 border border-white/10">
                <div className="flex items-center space-x-3 mb-6">
                  <Sparkles className="w-8 h-8 text-purple-400" />
                  <h3 className="text-2xl font-bold text-white">Why Choose Us?</h3>
                </div>
                <div className="space-y-4">
                  {[
                    'Industry-leading response times',
                    'AI-powered intelligent support',
                    'Dedicated success managers',
                    'Comprehensive onboarding',
                    'Continuous platform updates'
                  ].map((benefit, index) => (
                    <motion.div
                      key={index}
                      className="flex items-center space-x-3"
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0" />
                      <span className="text-gray-300">{benefit}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <motion.div
          className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="bg-gradient-to-r from-purple-600/20 to-indigo-600/20 backdrop-blur-sm rounded-2xl p-12 border border-white/10">
            <h2 className="text-4xl font-bold text-white mb-6">
              Ready to Get Started?
            </h2>
            <p className="text-xl text-gray-300 mb-8">
              Experience the power of AI-driven liquor retail management today
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.a
                href="/register"
                className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white px-8 py-4 rounded-xl font-bold hover:from-purple-500 hover:to-indigo-500 transition-all duration-300 flex items-center justify-center space-x-2"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <span>Start Free Trial</span>
                <ArrowRight className="w-5 h-5" />
              </motion.a>
              <motion.button
                className="border border-white/20 text-white px-8 py-4 rounded-xl font-bold hover:bg-white/10 transition-all duration-300 flex items-center justify-center space-x-2"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Calendar className="w-5 h-5" />
                <span>Book Demo</span>
              </motion.button>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Footer */}
      <Footer />

      {/* Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'ContactPage',
            'mainEntity': {
              '@type': 'Organization',
              'name': 'LiquorPro',
              'description': 'AI-powered liquor store management and retail solutions',
              'contactPoint': [
                {
                  '@type': 'ContactPoint',
                  'telephone': '+1-555-LIQUOR-PRO',
                  'contactType': 'customer service',
                  'email': 'support@liquorpro.com',
                  'availableLanguage': 'English',
                  'hoursAvailable': 'Mo,Tu,We,Th,Fr 09:00-18:00 PST',
                  'areaServed': 'US'
                },
                {
                  '@type': 'ContactPoint',
                  'contactType': 'technical support',
                  'email': 'support@liquorpro.com',
                  'availableLanguage': 'English',
                  'hoursAvailable': 'Mo,Tu,We,Th,Fr,Sa,Su 00:00-23:59',
                  'description': 'AI-powered 24/7 technical support'
                }
              ],
              'address': {
                '@type': 'PostalAddress',
                'streetAddress': '123 Business Ave',
                'addressLocality': 'San Francisco',
                'addressRegion': 'CA',
                'postalCode': '94105',
                'addressCountry': 'US'
              },
              'sameAs': [
                'https://twitter.com/liquorpro',
                'https://linkedin.com/company/liquorpro'
              ]
            }
          })
        }}
      />
    </div>
  );
}