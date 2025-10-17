'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { 
  Target,
  Users,
  Award,
  TrendingUp,
  Heart,
  Zap,
  Shield,
  Globe,
  Star,
  CheckCircle,
  ArrowRight,
  Bot,
  BarChart3,
  Sparkles,
  Wine,
  Rocket,
  Clock
} from 'lucide-react';
import Footer from '@/components/Footer';
import Header from '@/components/Header';

const stats = [
  {
    number: '75,000+',
    label: 'Active Retailers',
    description: 'Businesses transformed worldwide',
    icon: <Users className="w-8 h-8" />,
    gradient: 'from-blue-500 to-cyan-500'
  },
  {
    number: '99.99%',
    label: 'Uptime Guaranteed',
    description: 'Enterprise-grade reliability',
    icon: <Shield className="w-8 h-8" />,
    gradient: 'from-green-500 to-emerald-500'
  },
  {
    number: '$50M+',
    label: 'Revenue Processed',
    description: 'Monthly transaction volume',
    icon: <TrendingUp className="w-8 h-8" />,
    gradient: 'from-purple-500 to-indigo-500'
  },
  {
    number: '24/7',
    label: 'Expert Support',
    description: 'Always here to help you succeed',
    icon: <Clock className="w-8 h-8" />,
    gradient: 'from-amber-500 to-orange-500'
  }
];

const values = [
  {
    title: 'AI-First Innovation',
    description: 'We leverage cutting-edge artificial intelligence to solve real-world retail challenges.',
    icon: <Bot className="w-8 h-8" />,
    gradient: 'from-purple-500 to-indigo-600'
  },
  {
    title: 'Customer Success',
    description: 'Your success is our success. We build relationships, not just software.',
    icon: <Heart className="w-8 h-8" />,
    gradient: 'from-pink-500 to-rose-500'
  },
  {
    title: 'Continuous Excellence',
    description: 'We never stop improving, innovating, and pushing boundaries.',
    icon: <Rocket className="w-8 h-8" />,
    gradient: 'from-blue-500 to-cyan-500'
  },
  {
    title: 'Industry Leadership',
    description: 'Setting the standard for intelligent retail management solutions.',
    icon: <Award className="w-8 h-8" />,
    gradient: 'from-amber-500 to-yellow-500'
  }
];

const timeline = [
  {
    year: '2023',
    title: 'Founded with Vision',
    description: 'LiquorPro was founded with a mission to transform liquor retail through AI innovation.'
  },
  {
    year: '2024',
    title: 'AI Breakthrough',
    description: 'Launched revolutionary AI-powered inventory management and predictive analytics.'
  },
  {
    year: '2025',
    title: 'Industry Leader',
    description: 'Recognized as the leading AI-powered liquor retail management platform globally.'
  }
];

export default function AboutPage() {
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
              <span className="text-purple-300 text-sm font-medium tracking-wider uppercase">Our Story</span>
              <motion.div 
                className="w-3 h-3 bg-gradient-to-r from-indigo-400 to-purple-400 rounded-full"
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity, delay: 1 }}
              />
            </div>
            
            <h1 className="text-5xl md:text-7xl font-black mb-6 leading-tight">
              <span className="bg-gradient-to-r from-white via-purple-100 to-indigo-100 bg-clip-text text-transparent">
                Revolutionizing
              </span>
              <br />
              <span className="bg-gradient-to-r from-purple-400 to-indigo-400 bg-clip-text text-transparent">
                Liquor Retail
              </span>
            </h1>
            
            <p className="text-xl text-gray-300 max-w-4xl mx-auto mb-8 leading-relaxed">
              We're transforming the liquor retail industry with <span className="text-purple-300 font-semibold">AI-powered intelligence</span>, 
              empowering retailers worldwide to achieve unprecedented growth and efficiency.
            </p>

            <motion.div
              className="flex items-center justify-center space-x-8 text-sm text-purple-300"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              <div className="flex items-center space-x-2">
                <Wine className="w-5 h-5" />
                <span>Est. 2023</span>
              </div>
              <div className="flex items-center space-x-2">
                <Globe className="w-5 h-5" />
                <span>Global Reach</span>
              </div>
              <div className="flex items-center space-x-2">
                <Sparkles className="w-5 h-5" />
                <span>AI-Powered</span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section className="relative py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="flex items-center space-x-3 mb-6">
                <Target className="w-8 h-8 text-purple-400" />
                <h2 className="text-4xl font-bold text-white">Our Mission</h2>
              </div>
              
              <p className="text-lg text-gray-300 mb-6 leading-relaxed">
                LiquorPro was founded with an ambitious vision: <span className="text-purple-300 font-semibold">revolutionize liquor retail</span> through 
                cutting-edge AI technology. We believe that intelligent business solutions should be accessible to everyone, 
                not just Fortune 500 companies.
              </p>
              
              <p className="text-lg text-gray-300 mb-8 leading-relaxed">
                That's why we've engineered LiquorPro to be <span className="text-indigo-300 font-semibold">powerful yet intuitive</span>, 
                comprehensive yet affordable, and infinitely scalable for businesses of all sizes.
              </p>

              <div className="space-y-4">
                {[
                  'AI-driven decision making for every retailer',
                  'Democratizing enterprise-grade technology',
                  'Empowering growth through intelligent automation'
                ].map((point, index) => (
                  <motion.div
                    key={index}
                    className="flex items-center space-x-3"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.2 }}
                  >
                    <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0" />
                    <span className="text-gray-300">{point}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              className="relative"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <div className="bg-gradient-to-br from-purple-600/20 to-indigo-600/20 backdrop-blur-sm rounded-2xl p-8 border border-white/10">
                <div className="flex items-center space-x-3 mb-6">
                  <Sparkles className="w-8 h-8 text-purple-400" />
                  <h3 className="text-2xl font-bold text-white">Our Core Values</h3>
                </div>
                
                <div className="grid gap-6">
                  {values.map((value, index) => (
                    <motion.div
                      key={index}
                      className="flex items-start space-x-4 p-4 rounded-xl bg-white/5 border border-white/10 hover:border-purple-400/30 transition-all duration-300"
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 }}
                      whileHover={{ y: -2 }}
                    >
                      <div className={`w-12 h-12 bg-gradient-to-r ${value.gradient} rounded-xl flex items-center justify-center text-white flex-shrink-0`}>
                        {value.icon}
                      </div>
                      <div>
                        <h4 className="font-semibold text-white mb-2">{value.title}</h4>
                        <p className="text-gray-400 text-sm">{value.description}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Trusted <span className="bg-gradient-to-r from-purple-400 to-indigo-400 bg-clip-text text-transparent">Worldwide</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Join the global community of retailers who have revolutionized their operations with AI-powered intelligence
            </p>
          </motion.div>
          
          <div className="grid md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                className="text-center p-8 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 hover:border-purple-400/30 transition-all duration-500"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10, scale: 1.02 }}
              >
                <div className={`inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r ${stat.gradient} rounded-2xl text-white mb-6 shadow-lg`}>
                  {stat.icon}
                </div>
                <div className="text-4xl md:text-5xl font-black text-white mb-2">
                  {stat.number}
                </div>
                <div className="text-purple-300 font-semibold mb-2">{stat.label}</div>
                <div className="text-gray-400 text-sm">{stat.description}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Our <span className="bg-gradient-to-r from-purple-400 to-indigo-400 bg-clip-text text-transparent">Journey</span>
            </h2>
            <p className="text-xl text-gray-300">
              From vision to industry leadership - the LiquorPro story
            </p>
          </motion.div>

          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-purple-500 to-indigo-500 rounded-full"></div>
            
            {timeline.map((item, index) => (
              <motion.div
                key={index}
                className={`relative flex items-center mb-12 ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
              >
                <div className={`w-1/2 ${index % 2 === 0 ? 'pr-8 text-right' : 'pl-8 text-left'}`}>
                  <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
                    <div className="text-3xl font-bold text-purple-400 mb-2">{item.year}</div>
                    <h3 className="text-xl font-semibold text-white mb-3">{item.title}</h3>
                    <p className="text-gray-300">{item.description}</p>
                  </div>
                </div>
                
                {/* Timeline Node */}
                <div className="absolute left-1/2 transform -translate-x-1/2 w-6 h-6 bg-gradient-to-r from-purple-500 to-indigo-500 rounded-full border-4 border-slate-900 z-10"></div>
              </motion.div>
            ))}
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
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Ready to Transform Your Business?
            </h2>
            <p className="text-xl text-gray-300 mb-8">
              Join the revolution and experience the power of AI-driven retail management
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
              <motion.a
                href="/contact"
                className="border border-white/20 text-white px-8 py-4 rounded-xl font-bold hover:bg-white/10 transition-all duration-300 text-center"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Schedule Demo
              </motion.a>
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
            '@type': 'AboutPage',
            'mainEntity': {
              '@type': 'Organization',
              '@id': 'https://liquorpro.com#organization',
              'name': 'LiquorPro',
              'description': 'Leading provider of AI-powered liquor store management software, intelligent POS systems, and automated retail solutions',
              'foundingDate': '2023',
              'industry': 'AI-Powered Retail Technology',
              'numberOfEmployees': '50-100',
              'slogan': 'Revolutionizing Liquor Retail with AI',
              'founders': [
                {
                  '@type': 'Person',
                  'name': 'LiquorPro Founding Team'
                }
              ],
              'knowsAbout': [
                'AI-Powered Liquor Store Management',
                'Intelligent Point of Sale Systems',
                'Automated Inventory Management',
                'Predictive Retail Analytics',
                'Smart Compliance Management',
                'Machine Learning for Retail',
                'AI Sales Processing',
                'Intelligent Purchase Management'
              ],
              'memberOf': {
                '@type': 'Organization',
                'name': 'AI Retail Technology Industry'
              },
              'awards': [
                'Leading AI Retail Platform 2025',
                'Innovation in Liquor Retail Management',
                'Best Enterprise SaaS Solution'
              ],
              'aggregateRating': {
                '@type': 'AggregateRating',
                'ratingValue': '4.9',
                'reviewCount': '1250',
                'bestRating': '5'
              }
            }
          })
        }}
      />
    </div>
  );
}