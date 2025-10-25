"use client"

import { motion } from 'framer-motion'
import { FileText, Shield, ShoppingCart, User, AlertCircle, Mail } from 'lucide-react'

export default function TermsOfService() {
  const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
  }

  const termsSections = [
    {
      icon: <User className="w-6 h-6" />,
      title: "Account Registration",
      content: [
        "Must be 18 years or older to create an account",
        "Provide accurate and complete information",
        "Maintain security of your account credentials",
        "Notify us immediately of unauthorized access"
      ]
    },
    {
      icon: <ShoppingCart className="w-6 h-6" />,
      title: "Product Purchases",
      content: [
        "All prices are in USD unless specified",
        "We reserve the right to limit quantities",
        "Products subject to availability",
        "Typographical errors may be corrected"
      ]
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: "Intellectual Property",
      content: [
        "All content is property of GlamOnBoard",
        "No unauthorized use of trademarks or logos",
        "User-generated content license granted to us",
        "Respect copyright and trademark laws"
      ]
    },
    {
      icon: <AlertCircle className="w-6 h-6" />,
      title: "Prohibited Activities",
      content: [
        "No fraudulent or illegal activities",
        "No harassment or abusive behavior",
        "No attempt to compromise website security",
        "No unauthorized commercial use"
      ]
    },
    {
      icon: <FileText className="w-6 h-6" />,
      title: "User Content",
      content: [
        "You own content you submit to us",
        "Grant us license to use submitted content",
        "Content must not violate third-party rights",
        "We may remove inappropriate content"
      ]
    },
    {
      icon: <Mail className="w-6 h-6" />,
      title: "Communications",
      content: [
        "Agree to receive transactional emails",
        "Marketing communications are opt-in",
        "Can unsubscribe from marketing at any time",
        "Service announcements may be sent to all users"
      ]
    }
  ]

  const importantClauses = [
    {
      title: "Limitation of Liability",
      content: "GlamOnBoard shall not be liable for any indirect, incidental, special, consequential or punitive damages resulting from your use of our services or products."
    },
    {
      title: "Indemnification",
      content: "You agree to indemnify and hold harmless GlamOnBoard from any claims, damages, liabilities, and expenses arising from your use of our services or violation of these terms."
    },
    {
      title: "Termination",
      content: "We may terminate or suspend your account and access to our services immediately, without prior notice, for conduct that we believe violates these Terms of Service."
    },
    {
      title: "Governing Law",
      content: "These Terms shall be governed by the laws of the State of California without regard to its conflict of law provisions. Any disputes shall be resolved in the courts of San Francisco County."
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
                <FileText className="w-8 h-8" />
              </div>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-gray-600 mb-6">
              Terms of <span className="text-pink-500">Service</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Please read these terms carefully before using our website and services.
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

          {/* Terms Sections Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {termsSections.map((section, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white border-2 border-pink-100 rounded-2xl p-6 hover:shadow-lg transition-all duration-300"
              >
                <div className="flex items-center space-x-3 mb-4">
                  <div className="bg-pink-100 w-12 h-12 rounded-xl flex items-center justify-center text-pink-500">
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

          {/* Important Legal Clauses */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-600 mb-4">
                Important <span className="text-pink-500">Legal Clauses</span>
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Key legal provisions that protect both you and GlamOnBoard
              </p>
            </div>

            <div className="space-y-6">
              {importantClauses.map((clause, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white border-2 border-pink-100 rounded-2xl p-6"
                >
                  <h3 className="text-xl font-bold text-gray-600 mb-3">{clause.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{clause.content}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Detailed Sections */}
          <div className="space-y-12">
            {/* Products and Services */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-pink-50 rounded-2xl p-8"
            >
              <h3 className="text-2xl font-bold text-gray-600 mb-4">Products and Services</h3>
              <div className="space-y-4 text-gray-600">
                <p>
                  All products and services available on our website are subject to these Terms. We make every effort 
                  to display our products as accurately as possible, but we cannot guarantee that your computer monitor's 
                  display of any color will be accurate.
                </p>
                <p>
                  We reserve the right to limit the sales of our products or services to any person, geographic region, 
                  or jurisdiction. We may exercise this right on a case-by-case basis.
                </p>
                <div className="bg-white rounded-xl p-4 mt-4">
                  <h4 className="font-semibold text-gray-600 mb-2">Product Information:</h4>
                  <ul className="space-y-2 text-sm text-gray-600">
                    <li className="flex items-center">
                      <div className="w-2 h-2 bg-purple-400 rounded-full mr-3"></div>
                      <span>Product descriptions may vary slightly from actual products</span>
                    </li>
                    <li className="flex items-center">
                      <div className="w-2 h-2 bg-purple-400 rounded-full mr-3"></div>
                      <span>Prices subject to change without notice</span>
                    </li>
                    <li className="flex items-center">
                      <div className="w-2 h-2 bg-purple-400 rounded-full mr-3"></div>
                      <span>Products available while supplies last</span>
                    </li>
                  </ul>
                </div>
              </div>
            </motion.div>

            {/* User Responsibilities */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white border-2 border-pink-100 rounded-2xl p-8"
            >
              <h3 className="text-2xl font-bold text-gray-600 mb-4">User Responsibilities</h3>
              <div className="space-y-4 text-gray-600">
                <p>
                  You are responsible for maintaining the confidentiality of your account and password and for restricting 
                  access to your computer. You agree to accept responsibility for all activities that occur under your account or password.
                </p>
                <p>
                  You may not use our products for any illegal or unauthorized purpose nor may you, in the use of the Service, 
                  violate any laws in your jurisdiction (including but not limited to copyright laws).
                </p>
              </div>
            </motion.div>

            {/* Third-Party Links */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-pink-50 rounded-2xl p-8"
            >
              <h3 className="text-2xl font-bold text-gray-600 mb-4">Third-Party Links</h3>
              <div className="space-y-4 text-gray-600">
                <p>
                  Our website may contain links to third-party websites or services that are not owned or controlled by GlamOnBoard. 
                  We have no control over, and assume no responsibility for, the content, privacy policies, or practices of any 
                  third-party websites or services.
                </p>
                <p>
                  You acknowledge and agree that GlamOnBoard shall not be responsible or liable, directly or indirectly, for any 
                  damage or loss caused or alleged to be caused by or in connection with use of or reliance on any such content, 
                  goods, or services available on or through any such websites or services.
                </p>
              </div>
            </motion.div>

            {/* Changes to Terms */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white border-2 border-pink-100 rounded-2xl p-8"
            >
              <h3 className="text-2xl font-bold text-gray-600 mb-4">Changes to Terms</h3>
              <div className="space-y-4 text-gray-600">
                <p>
                  We reserve the right, at our sole discretion, to modify or replace these Terms at any time. If a revision is 
                  material, we will try to provide at least 30 days' notice prior to any new terms taking effect.
                </p>
                <p>
                  What constitutes a material change will be determined at our sole discretion. By continuing to access or use 
                  our website after those revisions become effective, you agree to be bound by the revised terms.
                </p>
              </div>
            </motion.div>

            

           
          </div>
        </div>
      </section>
    </div>
  )
}