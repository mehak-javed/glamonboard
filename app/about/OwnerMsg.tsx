import React from 'react'
import { motion } from 'framer-motion'

function OwnerMsg() {
  return (
    <div>{/* Owner Message Section */}
<section className="py-20 px-4 sm:px-6 lg:px-8 bg-linear-to-br from-pink-50 via-white to-purple-50">
  <div className="max-w-7xl mx-auto">
    <div className="grid lg:grid-cols-2 gap-16 items-center">
      {/* Image Section */}
      <motion.div
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="order-1 lg:order-2 relative"
      >
        {/* Main Image with Decorative Elements */}
        <div className="relative">
          <img
            src="https://plus.unsplash.com/premium_photo-1671305004889-46d15e7ac51f?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=987"
            alt="Mehak - Founder of GlamOnBoard"
            className="rounded-3xl shadow-2xl w-full h-auto object-cover"
          />
          
          {/* Decorative Background Elements */}
          <div className="absolute -bottom-6 -right-6 w-28 h-28 bg-pink-500 rounded-2xl rotate-12 opacity-20 z-0"></div>
          <div className="absolute -top-6 -left-6 w-24 h-24 bg-purple-400 rounded-2xl -rotate-12 opacity-20 z-0"></div>
          
        </div>
      </motion.div>

      {/* Content Section */}
      <motion.div
        initial={{ opacity: 0, x: 50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="order-2 lg:order-1 space-y-8"
      >
        {/* Section Header */}
        <div>
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-pink-500 font-semibold text-lg mb-3 block"
          >
            Founder's Note
          </motion.span>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-600 mb-4">
            A Message from <span className="text-pink-500">Sophie</span>
          </h2>
          <div className="w-24 h-1 bg-pink-500 rounded-full mb-6"></div>
        </div>

        {/* Message Content */}
        <div className="space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="relative"
          >
            <div className="absolute -left-4 top-0 text-4xl text-pink-300 font-serif">"</div>
            <p className="text-gray-700 text-lg leading-relaxed pl-6">
              Hello beautiful souls! I'm Mehak, the heart and soul behind GlamOnBoard. My journey into the
              world of beauty started not in a corporate lab, but at my grandmother's dressing table,
              watching her transform with simple, natural ingredients that celebrated her natural beauty.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
          >
            <p className="text-gray-700 text-lg leading-relaxed">
              I believe that beauty should be accessible, joyful, and empowering. Every product
              we create is infused with this philosophy. We test every formulation rigorously,
              ensuring it not only delivers stunning results but also nourishes your skin and 
              celebrates your unique features.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
            className="bg-white border-l-4 border-pink-500 pl-6 py-6 rounded-r-2xl shadow-sm"
          >
            <p className="text-gray-800 text-lg leading-relaxed italic">
              When you choose GlamOnBoard, you're not just buying a product – you're joining a
              family that celebrates your unique beauty journey. Thank you for trusting us to be
              part of your routine and for helping us grow this beautiful community.
            </p>
          </motion.div>

          {/* Signature */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.7 }}
            className="pt-4"
          >
            <div className="flex items-center space-x-4">
              
              <div>
                <p className="font-bold text-pink-500 text-xl">Sophie Anzal</p>
                <p className="text-gray-600 text-sm">Founder & CEO, GlamOnBoard</p>
              </div>
            </div>
          </motion.div>
         
        </div>
      </motion.div>
    </div>
  </div>
</section></div>
  )
}

export default OwnerMsg