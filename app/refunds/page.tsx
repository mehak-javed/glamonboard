"use client"

import { motion } from 'framer-motion'
import { RefreshCw, Package, Clock, Shield, CreditCard, Mail } from 'lucide-react'

export default function RefundPolicy() {
  const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
  }

  const refundSections = [
    {
      icon: <Clock className="w-6 h-6" />,
      title: "30-Day Return Window",
      content: [
        "Returns accepted within 30 days of purchase",
        "Products must be in original condition",
        "Original packaging required",
        "Proof of purchase necessary"
      ]
    },
    {
      icon: <RefreshCw className="w-6 h-6" />,
      title: "Refund Processing",
      content: [
        "Refunds processed within 5-7 business days",
        "Original payment method will be credited",
        "Shipping costs are non-refundable",
        "Return shipping paid by customer"
      ]
    },
    {
      icon: <Package className="w-6 h-6" />,
      title: "Return Conditions",
      content: [
        "Products must be unopened and unused",
        "Seals must be intact on all items",
        "All original tags and labels attached",
        "No signs of wear or damage"
      ]
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: "Damaged or Defective Items",
      content: [
        "Immediate replacement for damaged items",
        "Photos required for damage verification",
        "Contact us within 48 hours of delivery",
        "Free return shipping for defective products"
      ]
    },
    {
      icon: <CreditCard className="w-6 h-6" />,
      title: "Non-Refundable Items",
      content: [
        "Opened skincare and cosmetic products",
        "Personal care items for hygiene reasons",
        "Sale and clearance items",
        "Gift cards and digital products"
      ]
    },
    {
      icon: <Mail className="w-6 h-6" />,
      title: "Return Process",
      content: [
        "Contact customer service first",
        "Receive return authorization number",
        "Package items securely with RMA number",
        "Ship to provided return address"
      ]
    }
  ]

  const timelineSteps = [
    {
      step: 1,
      title: "Contact Support",
      description: "Email us at returns@glamonboard.com within 30 days of purchase"
    },
    {
      step: 2,
      title: "Get Authorization",
      description: "Receive your Return Merchandise Authorization (RMA) number"
    },
    {
      step: 3,
      title: "Package Items",
      description: "Include all original items, packaging, and your RMA number"
    },
    {
      step: 4,
      title: "Ship Returns",
      description: "Ship to our return address using a trackable shipping method"
    },
    {
      step: 5,
      title: "Receive Refund",
      description: "Get your refund processed within 5-7 business days after inspection"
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
                <RefreshCw className="w-8 h-8" />
              </div>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-gray-600 mb-6">
              Refund <span className="text-pink-600">Policy</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We stand behind our products. Learn about our hassle-free return and refund process.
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
              At GlamOnBoard, we want you to be completely satisfied with your purchase. If you're not happy with your order, 
              we're here to help. Our refund policy is designed to be fair and straightforward.
            </p>
          </motion.div>

          {/* Refund Sections Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {refundSections.map((section, index) => (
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
                  <h3 className="text-xl font-bold text-gray-900">{section.title}</h3>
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

          {/* Return Process Timeline */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-600 mb-4">
                Simple Return <span className="text-pink-600">Process</span>
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Follow these easy steps to return your items and get your refund
              </p>
            </div>

            <div className="relative">
              {/* Timeline Line */}
              <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-pink-200 transform translate-x-4"></div>
              
              <div className="space-y-8">
                {timelineSteps.map((step, index) => (
                  <motion.div
                    key={step.step}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.2 }}
                    className="flex items-start space-x-6"
                  >
                    <div className="relative z-10">
                      <div className="w-16 h-16 bg-pink-500 rounded-2xl flex items-center justify-center text-white font-bold text-lg">
                        {step.step}
                      </div>
                    </div>
                    <div className="flex-1 pt-3">
                      <h3 className="text-xl font-bold text-gray-600 mb-2">{step.title}</h3>
                      <p className="text-gray-600">{step.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Detailed Sections */}
          <div className="space-y-12">
            {/* Eligibility Section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-pink-50 rounded-2xl p-8"
            >
              <h3 className="text-2xl font-bold text-gray-600 mb-4">Refund Eligibility</h3>
              <div className="space-y-4 text-gray-600">
                <p>
                  To be eligible for a return and refund, your item must be in the same condition that you received it. 
                  It must be unused, with tags, and in its original packaging. You'll also need the receipt or proof of purchase.
                </p>
                <div className="grid md:grid-cols-2 gap-6 mt-6">
                  <div className="bg-white rounded-xl p-4">
                    <h4 className="font-semibold text-pink-600 mb-3">✅ Eligible for Refund</h4>
                    <ul className="space-y-2 text-sm">
                      <li className="flex items-center">
                        <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                        <span>Unopened skincare products</span>
                      </li>
                      <li className="flex items-center">
                        <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                        <span>Unused makeup with seals intact</span>
                      </li>
                      <li className="flex items-center">
                        <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                        <span>Damaged during shipping</span>
                      </li>
                      <li className="flex items-center">
                        <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                        <span>Wrong item received</span>
                      </li>
                    </ul>
                  </div>
                  <div className="bg-white rounded-xl p-4">
                    <h4 className="font-semibold text-gray-600 mb-3">❌ Not Eligible for Refund</h4>
                    <ul className="space-y-2 text-sm">
                      <li className="flex items-center">
                        <div className="w-2 h-2 bg-red-500 rounded-full mr-3"></div>
                        <span>Opened skincare or cosmetics</span>
                      </li>
                      <li className="flex items-center">
                        <div className="w-2 h-2 bg-red-500 rounded-full mr-3"></div>
                        <span>Items on final sale</span>
                      </li>
                      <li className="flex items-center">
                        <div className="w-2 h-2 bg-red-500 rounded-full mr-3"></div>
                        <span>Gift cards</span>
                      </li>
                      <li className="flex items-center">
                        <div className="w-2 h-2 bg-red-500 rounded-full mr-3"></div>
                        <span>Personalized items</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Exchanges Section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white border-2 border-pink-100 rounded-2xl p-8"
            >
              <h3 className="text-2xl font-bold text-gray-600 mb-4">Exchanges</h3>
              <div className="space-y-4 text-gray-600">
                <p>
                  We gladly accept exchanges for the same product in a different shade or size. The fastest way to ensure you get 
                  what you want is to return the item you have, and once the return is accepted, make a separate purchase for the new item.
                </p>
                <p>
                  If the item was marked as a gift when purchased and shipped directly to you, you'll receive a gift credit for the 
                  value of your return. Once the returned item is received, a gift certificate will be mailed to you.
                </p>
              </div>
            </motion.div>

            {/* Shipping Returns Section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-pink-50 rounded-2xl p-8"
            >
              <h3 className="text-2xl font-bold text-gray-600 mb-4">Shipping Returns</h3>
              <div className="space-y-4 text-gray-600">
                <p>
                  You will be responsible for paying for your own shipping costs for returning your item. Shipping costs are 
                  non-refundable. If you receive a refund, the cost of return shipping will be deducted from your refund.
                </p>
                <p>
                  Depending on where you live, the time it may take for your exchanged product to reach you may vary.
                </p>
                <div className="bg-white rounded-xl p-4 mt-4">
                  <h4 className="font-semibold text-gray-600 mb-2">Return Shipping Address:</h4>
                  <p className="text-sm text-gray-600">
                    GlamOnBoard Returns<br />
                    123 Beauty Returns Center<br />
                    Glam City, GL 12345<br />
                    United States
                  </p>
                </div>
              </div>
            </motion.div>

           
          </div>
        </div>
      </section>
    </div>
  )
}