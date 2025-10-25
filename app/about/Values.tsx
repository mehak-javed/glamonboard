import React from 'react'
import { motion } from 'framer-motion'
import { Card, CardContent } from '@/components/ui/card'
import { Heart, Sparkles, Users, Target } from 'lucide-react'
function Values() {

    const fadeInUp = {
    initial: { opacity: 0, y: 30 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
  }

  const staggerContainer = {
    animate: {
      transition: {
        staggerChildren: 0.2
      }
    }
  }
const values = [
    {
      icon: <Heart className="w-8 h-8" />,
      title: "Quality First",
      description: "We never compromise on the quality of our ingredients and formulations."
    },
    {
      icon: <Sparkles className="w-8 h-8" />,
      title: "Innovation",
      description: "Constantly evolving to bring you the latest in beauty technology."
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Community",
      description: "Building a supportive community where everyone feels beautiful."
    },
    {
      icon: <Target className="w-8 h-8" />,
      title: "Excellence",
      description: "Striving for excellence in every product and customer experience."
    }
  ]

  return (
    <div><section className="relative py-24 px-4 sm:px-6 lg:px-8 overflow-hidden bg-linear-to-br from-pink-50 via-white to-purple-50">
        {/* Decorative background elements */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-pink-200 rounded-full filter blur-3xl opacity-20 -translate-y-1/2 translate-x-1/2"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-200 rounded-full filter blur-3xl opacity-20 translate-y-1/2 -translate-x-1/2"></div>
        
        <div className="max-w-7xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-20"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="inline-block mb-4 px-6 py-2 bg-pink-500 text-white text-sm font-semibold rounded-full shadow-lg"
            >
              Our Values
            </motion.div>
            <h2 className="text-5xl md:text-6xl font-bold bg-pink-500  bg-clip-text text-transparent mb-6">
              What Drives Us
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              The principles that guide everything we do at GlamOnBoard
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8"
          >
            {values.map((value, index) => (
              <motion.div key={index} variants={fadeInUp}>
                <motion.div
                  whileHover={{ y: -8, scale: 1.02 }}
                  transition={{ duration: 0.3 }}
                  className="group h-full"
                >
                  <Card className="relative border-0 bg-white/80 backdrop-blur-sm hover:bg-white transition-all duration-500 hover:shadow-2xl h-full overflow-hidden">
                    {/* Gradient overlay on hover */}
                    <div className="absolute inset-0 bg-linear-to-br from-pink-500/0 via-purple-500/0 to-pink-500/0 group-hover:from-pink-500/5 group-hover:via-purple-500/5 group-hover:to-pink-500/5 transition-all duration-500"></div>
                    
                    <CardContent className="relative p-8 text-center">
                      <motion.div
                        whileHover={{ rotate: [0, -10, 10, -10, 0], scale: 1.1 }}
                        transition={{ duration: 0.5 }}
                        className="relative mb-6 mx-auto w-20 h-20"
                      >
                        <div className="absolute inset-0 bg-linear-to-br from-pink-400 to-purple-500 rounded-2xl opacity-20 group-hover:opacity-30 transition-opacity blur-xl"></div>
                        <div className="relative bg-pink-100 w-20 h-20 rounded-2xl flex items-center justify-center text-pink-600 group-hover:from-pink-200 group-hover:to-purple-200 transition-all duration-300 shadow-lg group-hover:shadow-xl">
                          <div className="text-3xl">
                            {value.icon}
                          </div>
                        </div>
                      </motion.div>
                      
                      <h3 className="text-xl font-bold text-gray-600 mb-4 transition-all duration-300">
                        {value.title}
                      </h3>
                      <p className="text-gray-600 leading-relaxed">
                        {value.description}
                      </p>
                    </CardContent>
                  </Card>
                </motion.div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section></div>
  )
}

export default Values