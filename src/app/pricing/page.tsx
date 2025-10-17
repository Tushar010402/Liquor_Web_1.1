'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { 
  Check, 
  Star,
  Zap,
  Shield,
  Users,
  TrendingUp,
  Sparkles,
  Crown,
  ArrowRight,
  Bot,
  BarChart3,
  Smartphone,
  Globe
} from 'lucide-react';
import Footer from '@/components/Footer';
import Header from '@/components/Header';

interface PricingPlan {
  id: string;
  name: string;
  price: number;
  description: string;
  features: string[];
  popular?: boolean;
  enterprise?: boolean;
  aiFeatures: string[];
  icon: React.ReactNode;
  gradient: string;
  buttonText: string;
  href: string;
}

const pricingPlans: PricingPlan[] = [
  {
    id: 'starter',
    name: 'Smart Starter',
    price: 49,
    description: 'AI-powered essentials for single-location stores',
    icon: <Zap className="w-6 h-6" />,
    gradient: 'from-blue-500 to-cyan-500',
    buttonText: 'Start 2-Month Free Trial',
    href: '/register',
    features: [
      'AI-Powered POS System',
      'Smart Inventory Management',
      'Automated Sales Reporting',
      'Mobile App Access',
      'Email Support',
      'Basic Analytics Dashboard'
    ],
    aiFeatures: [
      'AI Purchase Recommendations',
      'Smart Stock Alerts',
      'Automated Price Optimization'
    ]
  },
  {
    id: 'professional',
    name: 'Pro Intelligence',
    price: 149,
    description: 'Advanced AI analytics for growing businesses',
    popular: true,
    icon: <BarChart3 className="w-6 h-6" />,
    gradient: 'from-purple-500 to-indigo-600',
    buttonText: 'Start 2-Month Free Trial',
    href: '/register',
    features: [
      'Everything in Smart Starter',
      'Advanced AI Analytics',
      'Multi-Location Support (up to 3)',
      'Real-time Inventory Sync',
      'Priority Phone Support',
      'Custom Reports & Dashboards',
      'API Access',
      'Advanced User Management'
    ],
    aiFeatures: [
      'Predictive Demand Forecasting',
      'AI-Driven Sales Insights',
      'Intelligent Vendor Analysis',
      'Automated Reorder Points',
      'Smart Pricing Strategies'
    ]
  },
  {
    id: 'enterprise',
    name: 'Enterprise AI',
    price: 399,
    description: 'Complete AI-driven solution for large operations',
    enterprise: true,
    icon: <Crown className="w-6 h-6" />,
    gradient: 'from-amber-500 to-orange-600',
    buttonText: 'Contact Sales',
    href: '/contact',
    features: [
      'Everything in Pro Intelligence',
      'Unlimited Locations',
      'White-label Options',
      'Dedicated Account Manager',
      '24/7 Premium Support',
      'Custom Integrations',
      'Advanced Security Features',
      'Training & Onboarding'
    ],
    aiFeatures: [
      'Enterprise AI Dashboard',
      'Advanced Machine Learning',
      'Custom AI Models',
      'Predictive Business Intelligence',
      'Automated Compliance Monitoring'
    ]
  }
];

export default function PricingPage() {
  const [isYearly, setIsYearly] = useState(false);
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);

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
      <section className="relative pt-32 pb-20" aria-labelledby="pricing-hero">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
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
              <span className="text-purple-300 text-sm font-medium tracking-wider uppercase">AI-Powered Pricing</span>
              <motion.div 
                className="w-3 h-3 bg-gradient-to-r from-indigo-400 to-purple-400 rounded-full"
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity, delay: 1 }}
              />
            </div>
            
            <h1 id="pricing-hero" className="text-5xl md:text-7xl font-black mb-6 leading-tight">
              <span className="bg-gradient-to-r from-white via-purple-100 to-indigo-100 bg-clip-text text-transparent">
                Intelligent
              </span>
              <br />
              <span className="bg-gradient-to-r from-purple-400 to-indigo-400 bg-clip-text text-transparent">
                Pricing Plans
              </span>
            </h1>
            
            <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-8 leading-relaxed">
              Transform your liquor business with AI-driven management solutions. 
              <span className="text-purple-300 font-semibold">2-month free trial</span>, no setup fees, cancel anytime.
            </p>

            {/* Billing Toggle */}
            <motion.div 
              className="flex items-center justify-center space-x-4 mb-12"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              <span className={`font-medium ${!isYearly ? 'text-white' : 'text-gray-400'}`}>Monthly</span>
              <button
                onClick={() => setIsYearly(!isYearly)}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 focus:ring-offset-gray-900 ${
                  isYearly ? 'bg-purple-600' : 'bg-gray-600'
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    isYearly ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
              <span className={`font-medium ${isYearly ? 'text-white' : 'text-gray-400'}`}>Yearly</span>
              {isYearly && (
                <motion.span 
                  className="bg-gradient-to-r from-green-400 to-emerald-400 text-green-900 px-3 py-1 rounded-full text-sm font-bold"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 500, damping: 20 }}
                >
                  Save 20%
                </motion.span>
              )}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="relative py-20" aria-labelledby="pricing-plans">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 id="pricing-plans" className="sr-only">AI-Powered Pricing Plans</h2>
          <div className="grid lg:grid-cols-3 gap-8">
            {pricingPlans.map((plan, index) => {
              const displayPrice = isYearly ? Math.round(plan.price * 0.8) : plan.price;
              
              return (
                <motion.article
                  key={plan.id}
                  className={`relative p-8 rounded-2xl backdrop-blur-sm border transition-all duration-500 ${
                    plan.popular
                      ? 'bg-gradient-to-br from-purple-600/20 to-indigo-600/20 border-purple-400/50 shadow-2xl shadow-purple-500/25'
                      : 'bg-white/5 border-white/10 hover:border-purple-400/30'
                  } ${
                    hoveredCard === plan.id ? 'scale-105 shadow-2xl' : ''
                  }`}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  whileHover={{ y: -10 }}
                  onMouseEnter={() => setHoveredCard(plan.id)}
                  onMouseLeave={() => setHoveredCard(null)}
                >
                  {/* Popular Badge */}
                  {plan.popular && (
                    <motion.div
                      className="absolute -top-4 left-1/2 transform -translate-x-1/2"
                      initial={{ scale: 0, rotate: -12 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{ type: "spring", stiffness: 500, damping: 20, delay: 0.5 }}
                    >
                      <div className="bg-gradient-to-r from-purple-500 to-indigo-600 text-white px-6 py-2 rounded-full text-sm font-bold shadow-lg flex items-center space-x-2">
                        <Star className="w-4 h-4 fill-current" />
                        <span>Most Popular</span>
                        <Sparkles className="w-4 h-4" />
                      </div>
                    </motion.div>
                  )}

                  {/* Plan Header */}
                  <div className="text-center mb-8">
                    <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-r ${plan.gradient} text-white mb-4 shadow-lg`}>
                      {plan.icon}
                    </div>
                    
                    <h3 className="text-2xl font-bold text-white mb-2">{plan.name}</h3>
                    
                    <div className="flex items-center justify-center space-x-2 mb-4">
                      <span className="text-5xl font-black text-white">₹{displayPrice}</span>
                      <div className="text-left">
                        <span className="text-gray-300 text-lg">/month</span>
                        {isYearly && (
                          <div className="text-green-400 text-sm font-medium">Save 20%</div>
                        )}
                      </div>
                    </div>
                    
                    <p className="text-gray-300 mb-6">{plan.description}</p>
                    
                    <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                      {plan.enterprise ? (
                        <Link
                          href={plan.href}
                          className={`block w-full bg-gradient-to-r ${plan.gradient} text-white px-8 py-4 rounded-xl font-bold hover:shadow-lg transition-all duration-300 text-center`}
                        >
                          {plan.buttonText}
                        </Link>
                      ) : (
                        <a
                          href={plan.href}
                          className={`block w-full bg-gradient-to-r ${plan.gradient} text-white px-8 py-4 rounded-xl font-bold hover:shadow-lg transition-all duration-300 text-center`}
                        >
                          {plan.buttonText}
                        </a>
                      )}
                    </motion.div>
                  </div>

                  {/* Features */}
                  <div className="space-y-6">
                    <div>
                      <h4 className="text-white font-semibold mb-4 flex items-center">
                        <Shield className="w-5 h-5 mr-2 text-purple-400" />
                        Core Features
                      </h4>
                      <ul className="space-y-3">
                        {plan.features.map((feature, featureIndex) => (
                          <motion.li
                            key={featureIndex}
                            className="flex items-start space-x-3"
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 * featureIndex }}
                          >
                            <Check className="w-5 h-5 text-green-400 mt-0.5 flex-shrink-0" />
                            <span className="text-gray-300">{feature}</span>
                          </motion.li>
                        ))}
                      </ul>
                    </div>

                    {/* AI Features */}
                    <div>
                      <h4 className="text-white font-semibold mb-4 flex items-center">
                        <Bot className="w-5 h-5 mr-2 text-purple-400" />
                        AI-Powered Features
                      </h4>
                      <ul className="space-y-3">
                        {plan.aiFeatures.map((feature, featureIndex) => (
                          <motion.li
                            key={featureIndex}
                            className="flex items-start space-x-3"
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 * (featureIndex + plan.features.length) }}
                          >
                            <Sparkles className="w-5 h-5 text-purple-400 mt-0.5 flex-shrink-0" />
                            <span className="text-gray-300">{feature}</span>
                          </motion.li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>

          {/* Additional Benefits */}
          <motion.div
            className="mt-20 text-center"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h3 className="text-3xl font-bold text-white mb-8">Every Plan Includes</h3>
            <div className="grid md:grid-cols-4 gap-6">
              {[
                {
                  icon: <Shield className="w-8 h-8" />,
                  title: "2-Month Free Trial",
                  description: "Full access, no credit card required"
                },
                {
                  icon: <Users className="w-8 h-8" />,
                  title: "24/7 Support",
                  description: "Expert help when you need it"
                },
                {
                  icon: <Smartphone className="w-8 h-8" />,
                  title: "Mobile Apps",
                  description: "iOS & Android applications"
                },
                {
                  icon: <Globe className="w-8 h-8" />,
                  title: "Cloud-Based",
                  description: "Access anywhere, anytime"
                }
              ].map((benefit, index) => (
                <motion.div
                  key={index}
                  className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ y: -5 }}
                >
                  <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-indigo-600 rounded-xl flex items-center justify-center mx-auto mb-4 text-white">
                    {benefit.icon}
                  </div>
                  <h4 className="font-semibold text-white mb-2">{benefit.title}</h4>
                  <p className="text-gray-400 text-sm">{benefit.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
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
            <h3 className="text-4xl font-bold text-white mb-6">
              Ready to Transform Your Business?
            </h3>
            <p className="text-xl text-gray-300 mb-8">
              Join thousands of liquor retailers who have revolutionized their operations with AI-powered management.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.a
                href={'/register'}
                className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white px-8 py-4 rounded-xl font-bold hover:from-purple-500 hover:to-indigo-500 transition-all duration-300 flex items-center justify-center space-x-2"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <span>Start 2-Month Free Trial</span>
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

      {/* Structured Data for Pricing */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'SoftwareApplication',
            'name': 'LiquorPro AI Management System',
            'description': 'AI-powered comprehensive liquor store management system with intelligent inventory, sales processing, and analytics',
            'applicationCategory': 'Business Software',
            'operatingSystem': 'Web-based, iOS, Android',
            'offers': pricingPlans.map(plan => ({
              '@type': 'Offer',
              'name': `${plan.name} Plan`,
              'description': plan.description,
              'price': plan.price.toString(),
              'priceCurrency': 'USD',
              'billingIncrement': 'monthly',
              'priceValidUntil': '2025-12-31',
              'availability': 'InStock',
              'category': 'SaaS Software',
              'eligibleRegion': 'US'
            })),
            'featureList': [
              'AI-Powered Sales Processing',
              'Smart Purchase Management', 
              'Intelligent Inventory Control',
              'Real-time Analytics Dashboard',
              'Mobile POS System',
              'Automated Compliance Monitoring'
            ],
            'provider': {
              '@type': 'Organization',
              'name': 'LiquorPro',
              'url': 'https://liquorpro.com'
            }
          })
        }}
      />
    </div>
  );
}