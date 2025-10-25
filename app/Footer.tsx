"use client"

import { motion } from 'framer-motion'
import Link from 'next/link'
import { Instagram, Facebook, Twitter, Mail, Heart, ArrowUp } from 'lucide-react'
import { useState, useEffect } from 'react'

function Footer() {
  const [showScrollTop, setShowScrollTop] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
  }

  const staggerContainer = {
    animate: {
      transition: {
        staggerChildren: 0.1
      }
    }
  }

  const footerLinks = {
    company: [
      { name: 'About Us', href: '/about' },
      { name: 'Our Story', href: '/about' },
      
    ],
    support: [
      { name: 'Contact Us', href: '/contact' },
      { name: 'FAQ', href: '/faq' }
    ],
    legal: [
      { name: 'Privacy Policy', href: '/privacy' },
      { name: 'Terms of Service', href: '/terms' },
      { name: 'Refund Policy', href: '/refunds' },
    ]
  }

  const socialLinks = [
    { icon: Instagram, href: '#', color: 'hover:text-pink-500' },
    { icon: Facebook, href: '#', color: 'hover:text-purple-400' },
    { icon: Twitter, href: '#', color: 'hover:text-gray-600' },
    { icon: Mail, href: '#', color: 'hover:text-pink-500' }
  ]

  return (
    <footer className="bg-white border-t border-pink-100 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <motion.div
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-12"
        >
          {/* Brand Section with logo-1.png */}
          <motion.div variants={fadeInUp} className="lg:col-span-2">
            <Link href="/" className=" items-center space-x-3 mb-6 group">
              <div className="w-[350px] h-[90px] flex items-center justify-center overflow-hidden">
                <img 
                  src="/logo-1.png" 
                  alt="GlamOnBoard Logo"
                  className="w-full h-full object-cover"
                />
              </div>
            </Link>
           
            
            {/* Social Links */}
            <div className="w-[360px] flex space-x-3 items-center justify-center overflow-hidden">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.href}
                  variants={fadeInUp}
                  whileHover={{ scale: 1.1, y: -2 }}
                  className="bg-pink-400 p-3 rounded-xl text-gray-600 transition-all duration-300 hover:bg-pink-100"
                >
                  <social.icon className="w-5 h-5" />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Company Links */}
          <motion.div variants={fadeInUp}>
            <h4 className="text-lg font-semibold mb-6 text-pink-600">Company</h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link, index) => (
                <li key={index}>
                  <Link 
                    href={link.href}
                    className="text-gray-600 hover:text-pink-500 transition-all duration-300 hover:translate-x-1 transform block"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Support Links */}
          <motion.div variants={fadeInUp}>
            <h4 className="text-lg font-semibold mb-6 text-pink-600">Support</h4>
            <ul className="space-y-3">
              {footerLinks.support.map((link, index) => (
                <li key={index}>
                  <Link 
                    href={link.href}
                    className="text-gray-600 hover:text-pink-500 transition-all duration-300 hover:translate-x-1 transform block"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Legal Links */}
           <motion.div variants={fadeInUp}>
            <h4 className="text-lg font-semibold mb-6 text-pink-600">Legal</h4>
            <ul className="space-y-3">
              {footerLinks.legal.map((link, index) => (
                <li key={index}>
                  <Link 
                    href={link.href}
                    className="text-gray-600 hover:text-pink-500 transition-all duration-300 hover:translate-x-1 transform block"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

        </motion.div>
        {/* Bottom Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="pt-8 border-t border-pink-100 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0"
        >
          <div className="flex items-center space-x-2 text-gray-600">
            <span>© 2024 GlamOnBoard. All rights reserved.</span>
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 1, repeat: Infinity }}
            >
              <Heart className="w-4 h-4 fill-pink-500 text-pink-500" />
            </motion.div>
          </div>
          
          <div className="flex items-center space-x-6 text-sm text-gray-600">

            <div className="w-1 h-1 bg-gray-300 rounded-full"></div>
            <span>Privacy First</span>
            <div className="w-1 h-1 bg-gray-300 rounded-full"></div>
            <span>Ethical Beauty</span>
          </div>
        </motion.div>
      </div>

      {/* Scroll to Top Button */}
      <motion.button
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: showScrollTop ? 1 : 0, scale: showScrollTop ? 1 : 0 }}
        onClick={scrollToTop}
        className="fixed bottom-8 right-8 bg-pink-500 text-white p-3 rounded-xl shadow-lg hover:shadow-pink-200 transition-all duration-300 hover:scale-105 hover:bg-pink-600 z-50"
      >
        <ArrowUp className="w-5 h-5" />
      </motion.button>
    </footer>
  )
}

export default Footer