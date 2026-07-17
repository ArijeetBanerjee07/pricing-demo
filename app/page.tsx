"use client";

import React, { useState } from 'react';
import { Check, Zap, Globe, Shield, CreditCard, ChevronRight, Github, Twitter, Linkedin } from 'lucide-react';

const Navbar = () => (
  <nav className="fixed top-0 w-full z-50 border-b border-zinc-800 bg-zinc-950/50 backdrop-blur-md">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex justify-between h-16 items-center">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
            <Zap className="text-white w-5 h-5 fill-current" />
          </div>
          <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-zinc-400">
            pricing-demo
          </span>
        </div>
        <div className="hidden md:flex space-x-8 text-sm font-medium text-zinc-400">
          <a href="#" className="hover:text-white transition-colors">Features</a>
          <a href="#" className="hover:text-white transition-colors">Solutions</a>
          <a href="#" className="text-white transition-colors">Pricing</a>
          <a href="#" className="hover:text-white transition-colors">Resources</a>
        </div>
        <div className="flex items-center space-x-4">
          <button className="text-sm font-medium text-zinc-400 hover:text-white transition-colors">Log in</button>
          <button className="bg-white text-black px-4 py-2 rounded-full text-sm font-semibold hover:bg-zinc-200 transition-colors">
            Get Started
          </button>
        </div>
      </div>
    </div>
  </nav>
);

const PricingCard = ({ 
  tier, 
  price, 
  description, 
  features, 
  isPopular, 
  billingCycle 
}: { 
  tier: string, 
  price: string | number, 
  description: string, 
  features: string[], 
  isPopular?: boolean,
  billingCycle: 'monthly' | 'yearly'
}) => (
  <div className={`relative flex flex-col p-8 rounded-3xl border transition-all duration-300 hover:scale-[1.02] ${
    isPopular 
      ? 'bg-zinc-900 border-indigo-500 shadow-2xl shadow-indigo-500/10' 
      : 'bg-zinc-900/50 border-zinc-800 hover:border-zinc-700'
  }`}>
    {isPopular && (
      <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-indigo-500 text-white text-xs font-bold rounded-full tracking-wider uppercase">
        Most Popular
      </div>
    )}
    <div className="mb-8">
      <h3 className="text-xl font-bold text-white mb-2">{tier}</h3>
      <div className="flex items-baseline gap-1">
        <span className="text-4xl font-bold text-white">
          {typeof price === 'number' ? `$${price}` : price}
        </span>
        {typeof price === 'number' && (
          <span className="text-zinc-500 font-medium">/{billingCycle === 'monthly' ? 'mo' : 'yr'}</span>
        )}
      </div>
      <p className="mt-4 text-zinc-400 text-sm leading-relaxed">
        {description}
      </p>
    </div>
    
    <ul className="space-y-4 mb-8 flex-grow">
      {features.map((feature, i) => (
        <li key={i} className="flex items-start gap-3">
          <div className="mt-1 flex-shrink-0 w-5 h-5 rounded-full bg-zinc-800 flex items-center justify-center">
            <Check className="w-3 h-3 text-indigo-400" />
          </div>
          <span className="text-sm text-zinc-300">{feature}</span>
        </li>
      ))}
    </ul>

    <button className={`w-full py-3 rounded-xl font-semibold transition-all duration-200 flex items-center justify-center gap-2 ${
      isPopular 
        ? 'bg-indigo-600 text-white hover:bg-indigo-500 shadow-lg shadow-indigo-600/20' 
        : 'bg-white text-black hover:bg-zinc-200'
    }`}>
      Get Started
      <ChevronRight className="w-4 h-4" />
    </button>
  </div>
);

const Footer = () => (
  <footer className="border-t border-zinc-800 bg-zinc-950 pt-20 pb-10">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 mb-16">
        <div className="col-span-2">
          <div className="flex items-center space-x-2 mb-6">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
              <Zap className="text-white w-5 h-5 fill-current" />
            </div>
            <span className="text-xl font-bold text-white">pricing-demo</span>
          </div>
          <p className="text-zinc-400 text-sm max-w-xs mb-6">
            Building the future of digital infrastructure. Modern tools for modern teams.
          </p>
          <div className="flex space-x-4">
            <Twitter className="w-5 h-5 text-zinc-500 hover:text-white cursor-pointer transition-colors" />
            <Github className="w-5 h-5 text-zinc-500 hover:text-white cursor-pointer transition-colors" />
            <Linkedin className="w-5 h-5 text-zinc-500 hover:text-white cursor-pointer transition-colors" />
          </div>
        </div>
        <div>
          <h4 className="text-white font-bold mb-6">Product</h4>
          <ul className="space-y-4 text-sm text-zinc-400">
            <li><a href="#" className="hover:text-white transition-colors">Features</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Pricing</a></li>
            <li><a href="#" className="hover:text-white transition-colors">API Docs</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Changelog</a></li>
          </ul>
        </div>
        <div>
          <h4 className="text-white font-bold mb-6">Company</h4>
          <ul className="space-y-4 text-sm text-zinc-400">
            <li><a href="#" className="hover:text-white transition-colors">About</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Legal</a></li>
          </ul>
        </div>
        <div>
          <h4 className="text-white font-bold mb-6">Support</h4>
          <ul className="space-y-4 text-sm text-zinc-400">
            <li><a href="#" className="hover:text-white transition-colors">Help Center</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Discord</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Status</a></li>
          </ul>
        </div>
      </div>
      <div className="pt-8 border-t border-zinc-900 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-zinc-500 text-xs">
          © 2024 pricing-demo. All rights reserved.
        </p>
        <div className="flex space-x-6 text-xs text-zinc-500">
          <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          <a href="#" className="hover:text-white transition-colors">Cookie Settings</a>
        </div>
      </div>
    </div>
  </footer>
);

export default function PricingPage() {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('monthly');

  const plans = [
    {
      tier: "Free",
      price: 0,
      description: "Perfect for hobbyists and individual developers starting out.",
      features: [
        "3 projects included",
        "Basic analytics dashboard",
        "Community support",
        "1 GB storage",
        "Public API access",
        "Basic integrations"
      ]
    },
    {
      tier: "Pro",
      price: billingCycle === 'monthly' ? 29 : 290,
      description: "Ideal for growing teams needing advanced features and scale.",
      isPopular: true,
      features: [
        "Unlimited projects",
        "Advanced real-time analytics",
        "Priority email support",
        "100 GB storage",
        "Private API access",
        "Custom domain support",
        "Advanced team permissions",
        "24/7 uptime monitoring"
      ]
    },
    {
      tier: "Enterprise",
      price: "Custom",
      description: "Tailored solutions for large-scale operations and security.",
      features: [
        "Everything in Pro",
        "Unlimited storage",
        "Dedicated account manager",
        "Custom SLA guarantees",
        "SSO & SAML authentication",
        "Advanced security auditing",
        "Early access to new features",
        "On-premise deployment options"
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-zinc-950 text-white selection:bg-indigo-500/30">
      <Navbar />

      <main className="pt-32 pb-24 relative overflow-hidden">
        {/* Background Gradients */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10 pointer-events-none">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-600/10 blur-[120px] rounded-full" />
          <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-600/10 blur-[120px] rounded-full" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6 bg-clip-text text-transparent bg-gradient-to-b from-white to-zinc-500">
              Simple, transparent pricing.
            </h1>
            <p className="text-zinc-400 text-lg md:text-xl max-w-2xl mx-auto mb-10">
              Choose the plan that's right for you. No hidden fees. 
              {billingCycle === 'yearly' && <span className="text-indigo-400 font-semibold block mt-1">Save 20% with annual billing!</span>}
            </p>

            {/* Toggle Switch */}
            <div className="flex items-center justify-center gap-4">
              <span className={`text-sm font-medium transition-colors ${billingCycle === 'monthly' ? 'text-white' : 'text-zinc-500'}`}>Monthly</span>
              <button 
                onClick={() => setBillingCycle(billingCycle === 'monthly' ? 'yearly' : 'monthly')}
                className="w-14 h-7 bg-zinc-800 rounded-full p-1 relative flex items-center transition-all"
              >
                <div className={`w-5 h-5 bg-white rounded-full transition-all shadow-sm ${billingCycle === 'yearly' ? 'translate-x-7' : 'translate-x-0'}`} />
              </button>
              <span className={`text-sm font-medium transition-colors ${billingCycle === 'yearly' ? 'text-white' : 'text-zinc-500'}`}>Yearly</span>
            </div>
          </div>

          {/* Pricing Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
            {plans.map((plan, index) => (
              <PricingCard key={index} {...plan} billingCycle={billingCycle} />
            ))}
          </div>

          {/* FAQ/Trust section */}
          <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 text-center py-16 border-t border-zinc-900">
            <div className="flex flex-col items-center">
              <div className="w-12 h-12 bg-zinc-900 rounded-2xl flex items-center justify-center mb-4">
                <Shield className="w-6 h-6 text-indigo-400" />
              </div>
              <h5 className="font-bold mb-2">Secure Payments</h5>
              <p className="text-sm text-zinc-500">PCI-compliant transactions and encrypted data.</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-12 h-12 bg-zinc-900 rounded-2xl flex items-center justify-center mb-4">
                <Globe className="w-6 h-6 text-indigo-400" />
              </div>
              <h5 className="font-bold mb-2">Global Scale</h5>
              <p className="text-sm text-zinc-500">Deploy your applications to nodes worldwide.</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-12 h-12 bg-zinc-900 rounded-2xl flex items-center justify-center mb-4">
                <CreditCard className="w-6 h-6 text-indigo-400" />
              </div>
              <h5 className="font-bold mb-2">Refund Policy</h5>
              <p className="text-sm text-zinc-500">30-day money-back guarantee, no questions asked.</p>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
