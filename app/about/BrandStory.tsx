import React from 'react'
import { motion } from 'framer-motion'
import { Award, Users, Target } from 'lucide-react'
import Link from 'next/link'
function BrandStory() {
  const stats = [
    {
      icon: <Users className="w-6 h-6" />,
      number: "10K+",
      label: "Happy Customers"
    },
    {
      icon: <Award className="w-6 h-6" />,
      number: "50+",
      label: "Awards Won"
    },
    {
      icon: <Target className="w-6 h-6" />,
      number: "3",
      label: "Years of Excellence"
    }
  ]

  return (
    <div>
      {/* Brand Story Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-linear-to-br from-white to-pink-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              {/* Main Professional Image */}
              <div className="relative">
                <img
                  src="https://plus.unsplash.com/premium_photo-1677616799952-164927e5c665?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=987"
                  alt="Professional woman representing GlamOnBoard"
                  className="rounded-2xl shadow-2xl w-full h-auto object-cover"
                />
                {/* Decorative Element */}
                <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-pink-500 rounded-2xl rotate-12 opacity-90"></div>
                <div className="absolute -top-6 -left-6 w-20 h-20 bg-purple-400 rounded-2xl -rotate-12 opacity-80"></div>
              </div>

              {/* Stats Overlay */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5, duration: 0.6 }}
                className="absolute -bottom-8 left-8 bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg p-6"
              >
                <div className="grid grid-cols-3 gap-6">
                  {stats.map((stat, index) => (
                    <div key={index} className="text-center">
                      <div className="flex justify-center mb-2 text-pink-500">
                        {stat.icon}
                      </div>
                      <div className="text-2xl font-bold text-gray-900">{stat.number}</div>
                      <div className="text-sm text-gray-600">{stat.label}</div>
                    </div>
                  ))}
                </div>
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="space-y-8"
            >
              {/* Section Header */}
              <div>
                <motion.span
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 }}
                  className="text-pink-500 font-semibold text-lg mb-2 block"
                >
                  Our Story
                </motion.span>
                <h2 className="text-4xl md:text-5xl font-bold text-gray-600 mb-4">
                  Redefining <span className="text-pink-500">Beauty</span> Standards
                </h2>
                <div className="w-20 h-1 bg-pink-600 rounded-full"></div>
              </div>

              {/* Story Content */}
              <div className="space-y-6 text-gray-700 text-lg leading-relaxed">
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 }}
                  className="text-xl text-gray-800 font-medium"
                >
                  GlamOnBoard emerged from a vision to celebrate authentic beauty in a world of unrealistic standards.
                </motion.p>

                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 }}
                >
                  Founded in 2020, our journey began in a small home studio with a powerful mission: to create products 
                  that enhance your natural beauty rather than conceal it. We believe every individual deserves to feel 
                  confident and radiant in their own skin.
                </motion.p>

                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5 }}
                >
                  What started as a passion project has blossomed into a community of thousands who share our values 
                  of quality, authenticity, and empowerment. Each product is crafted with premium ingredients and 
                  formulated to bring out your unique glow.
                </motion.p>

                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.6 }}
                  className="bg-pink-50 border-l-4 border-pink-500 pl-6 py-4 rounded-r-lg"
                >
                  Today, we're more than a beauty brand – we're a movement dedicated to helping you discover 
                  the confidence that comes from embracing your true self.
                </motion.p>
              </div>

              {/* CTA Button */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.7 }}
                className="pt-4"
              >
                <Link href="/products">
                <button className="bg-pink-500 hover:bg-pink-600 text-white px-8 py-4 rounded-2xl font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl">
                  Discover Our Products
                </button>
                </Link>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default BrandStory