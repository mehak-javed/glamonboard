import React from 'react'
import { motion } from 'framer-motion'

function Mission() {
    return (
        <>
            {/* Mission Section */}
            <div>
            <section className="py-24 px-4 sm:px-6 lg:px-8 bg-linear-to-br from-white via-pink-50 to-purple-50 relative overflow-hidden">

                <div className="max-w-6xl mx-auto relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="text-center"
                    >
                        {/* Section Header */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.8 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2, duration: 0.6 }}
                            className="mb-12"
                        >

                            <h2 className="text-5xl md:text-6xl font-bold text-gray-600 mb-6">
                                Our <span className="text-transparent bg-pink-500 bg-clip-text">Mission</span>
                            </h2>
                            <div className="w-32 h-1 bg-linear-to-r from-pink-500 to-purple-400 rounded-full mx-auto"></div>
                        </motion.div>

                        {/* Mission Statement */}
                        <div className="grid lg:grid-cols-1 gap-12 items-start mb-16 ">

                            {/* Mission Text */}
                            <motion.div
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.6, duration: 0.7 }}
                                className="lg:col-span-2 w-full"
                            >
                                <div className="relative ">
                                    <div className="absolute -top-4 -left-4 text-6xl  text-pink-200 font-serif">"</div>
                                    <p className="text-2xl md:text-3xl text-gray-600 leading-relaxed font-light relative z-10 w-full">
                                        To <span className="font-semibold text-pink-500">empower individuals</span> to embrace their unique beauty through
                                        <span className="font-semibold text-purple-500"> high-quality, ethically-made products</span> that enhance natural
                                        features while promoting <span className="font-semibold text-gray-600">confidence and self-expression</span>.
                                    </p>
                                    <div className="absolute -bottom-8 -right-4 text-6xl text-purple-200 font-serif rotate-180">"</div>
                                </div>
                            </motion.div>


                        </div>

                    </motion.div>
                </div>
            </section>
            </div>
        </>
  )
}

export default Mission