"use client"

import { motion } from 'framer-motion'
import { Shield, Lock, Eye, Mail, User, CreditCard } from 'lucide-react'

export default function PrivacyPolicy() {
  const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
  }

  const privacySections = [
    {
      icon: <User className="w-6 h-6" />,
      title: "Information We Collect",
      content: [
        "Personal identification information (name, email address, phone number)",
        "Demographic information (age, gender, skin type preferences)",
        "Beauty preferences and product interests",
        "Purchase history and order details",
        "Communication preferences and feedback"
      ]
    },
    {
      icon: <Lock className="w-6 h-6" />,
      title: "How We Use Your Information",
      content: [
        "Process your orders and manage your account",
        "Provide personalized beauty recommendations",
        "Improve our products and services",
        "Send promotional emails (with your consent)",
        "Respond to customer service requests",
        "Administer contests, promotions, or surveys"
      ]
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: "Data Protection",
      content: [
        "SSL encryption for all data transmissions",
        "Regular security assessments and updates",
        "Limited access to personal information",
        "Secure payment processing systems",
        "Regular data backup and recovery procedures"
      ]
    },
    {
      icon: <Eye className="w-6 h-6" />,
      title: "Your Rights",
      content: [
        "Access and review your personal data",
        "Request correction of inaccurate information",
        "Delete your personal data (right to be forgotten)",
        "Object to processing of your personal data",
        "Data portability rights",
        "Withdraw consent at any time"
      ]
    },
    {
      icon: <Mail className="w-6 h-6" />,
      title: "Communication Preferences",
      content: [
        "Marketing emails (opt-in required)",
        "Product updates and announcements",
        "Beauty tips and educational content",
        "Personalized recommendations",
        "Order confirmations and shipping updates"
      ]
    },
    {
      icon: <CreditCard className="w-6 h-6" />,
      title: "Payment Security",
      content: [
        "We do not store credit card information",
        "All payments processed through PCI-compliant providers",
        "Encrypted payment data transmission",
        "Secure payment gateway integration",
        "Fraud detection and prevention systems"
      ]
    }
  ]

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-pink-50">
        <div className="max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex justify-center mb-6">
              <div className="w-16 h-16 bg-pink-500 rounded-2xl flex items-center justify-center text-white">
                <Shield className="w-8 h-8" />
              </div>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-gray-600 mb-6">
              Privacy <span className="text-pink-600">Policy</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Your privacy and data security are our top priorities. Learn how we protect and use your information.
            </p>
            <div className="mt-6 text-sm text-gray-600">
              Last updated: December 2024
            </div>
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Introduction */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-16 text-center"
          >
            <p className="text-lg text-gray-600 leading-relaxed max-w-4xl mx-auto">
              At GlamOnBoard, we are committed to protecting your privacy and ensuring the security of your personal information. 
              This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website 
              or make a purchase from us.
            </p>
          </motion.div>

          {/* Privacy Sections Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {privacySections.map((section, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white border-2 border-pink-100 rounded-2xl p-6 hover:shadow-lg transition-all duration-300"
              >
                <div className="flex items-center space-x-3 mb-4">
                  <div className="bg-pink-100 w-12 h-12 rounded-xl flex items-center justify-center text-pink-600">
                    {section.icon}
                  </div>
                  <h3 className="text-xl font-bold text-gray-600">{section.title}</h3>
                </div>
                <ul className="space-y-2">
                  {section.content.map((item, itemIndex) => (
                    <li key={itemIndex} className="flex items-start text-gray-600">
                      <div className="w-2 h-2 bg-purple-400 rounded-full mt-2 mr-3 shrink-0"></div>
                      <span className="text-sm leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>

          {/* Detailed Sections */}
          <div className="space-y-12">
            {/* Cookies Section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-pink-50 rounded-2xl p-8"
            >
              <h3 className="text-2xl font-bold text-gray-600 mb-4">Cookies and Tracking</h3>
              <div className="space-y-4 text-gray-600">
                <p>
                  We use cookies and similar tracking technologies to track activity on our website and hold certain information. 
                  Cookies are files with a small amount of data which may include an anonymous unique identifier.
                </p>
                <p>
                  You can instruct your browser to refuse all cookies or to indicate when a cookie is being sent. However, if you 
                  do not accept cookies, you may not be able to use some portions of our service.
                </p>
                <div className="bg-white rounded-xl p-4 mt-4">
                  <h4 className="font-semibold text-gray-600 mb-2">Types of cookies we use:</h4>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-center">
                      <div className="w-2 h-2 bg-pink-500 rounded-full mr-3"></div>
                      <span>Essential cookies for website functionality</span>
                    </li>
                    <li className="flex items-center">
                      <div className="w-2 h-2 bg-pink-500 rounded-full mr-3"></div>
                      <span>Analytics cookies to understand user behavior</span>
                    </li>
                    <li className="flex items-center">
                      <div className="w-2 h-2 bg-pink-500 rounded-full mr-3"></div>
                      <span>Preference cookies to remember your settings</span>
                    </li>
                  </ul>
                </div>
              </div>
            </motion.div>

            {/* Data Sharing Section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white border-2 border-pink-100 rounded-2xl p-8"
            >
              <h3 className="text-2xl font-bold text-gray-600 mb-4">Third-Party Sharing</h3>
              <div className="space-y-4 text-gray-600">
                <p>
                  We do not sell, trade, or rent your personal identification information to others. We may share generic aggregated 
                  demographic information not linked to any personal identification information regarding visitors and users with 
                  our business partners and trusted affiliates.
                </p>
                <p>
                  We may use third-party service providers to help us operate our business and the website or administer activities 
                  on our behalf, such as sending out newsletters or surveys. We may share your information with these third parties 
                  for those limited purposes provided that you have given us your permission.
                </p>
              </div>
            </motion.div>

            {/* Children's Privacy */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-pink-50 rounded-2xl p-8"
            >
              <h3 className="text-2xl font-bold text-gray-600 mb-4">Children's Privacy</h3>
              <div className="space-y-4 text-gray-600">
                <p>
                  Our service does not address anyone under the age of 13. We do not knowingly collect personally identifiable 
                  information from anyone under the age of 13. If you are a parent or guardian and you are aware that your child 
                  has provided us with personal data, please contact us.
                </p>
                <p>
                  If we become aware that we have collected personal data from anyone under the age of 13 without verification of 
                  parental consent, we take steps to remove that information from our servers.
                </p>
              </div>
            </motion.div>

            {/* Changes to Policy */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white border-2 border-pink-100 rounded-2xl p-8"
            >
              <h3 className="text-2xl font-bold text-gray-600 mb-4">Changes to This Privacy Policy</h3>
              <div className="space-y-4 text-gray-600">
                <p>
                  We may update our Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy 
                  Policy on this page and updating the "Last updated" date.
                </p>
                <p>
                  You are advised to review this Privacy Policy periodically for any changes. Changes to this Privacy Policy are 
                  effective when they are posted on this page.
                </p>
              </div>
            </motion.div>

           
          </div>
        </div>
      </section>
    </div>
  )
}