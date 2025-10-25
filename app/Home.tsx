'use client'

import { motion } from 'framer-motion'
import { ChevronRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import Link from 'next/link'

export default function GlamOnBoardLanding() {

  const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
  }

  return (
    <div className="min-h-screen bg-linear-to-br from-purple-50 via-pink-50 to-purple-100">


      {/* Hero Section */}
      <section className="pt-20 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto ">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="inline-block mb-4"
              >
                <span className="bg-pink-500 text-white px-4 py-2 rounded-full text-sm font-semibold">
                  ✨ At your Door Step
                </span>
              </motion.div>

              <h1 className="text-5xl text-gray-600 md:text-6xl font-bold  mb-6 leading-tight">
                Elevate Your Beauty
                <span className="bg-pink-500 bg-clip-text text-transparent"> Routine</span>
              </h1>

              <p className="text-xl text-gray-600 mb-8">
                Discover the secret to radiant confidence with #GlamOnBoard. Premium quality meets effortless elegance in every application.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/products">
                  <Button className="bg-pink-500 hover:bg-pink-600 text-white px-8 py-6 text-lg rounded-full">

                    Get Started Now
                    <ChevronRight className="ml-2" />

                  </Button>
                </Link>
                <Link href="/about">
                  <Button variant="outline" className="border-pink-500 text-pink-600 hover:bg-transparent hover:text-pink-600  px-8 py-6 text-lg rounded-full">

                    Learn More

                  </Button>
                </Link>
              </div>

              <div className="mt-8 flex items-center gap-8">
                <div>
                  <div className="text-3xl font-bold text-purple-400">50K+</div>
                  <div className="text-sm text-gray-600">Happy Customers</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-purple-400">4.9★</div>
                  <div className="text-sm text-gray-600">Average Rating</div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=800&q=80"
                  alt="Luxury beauty product"
                  className="w-full h-[500px] object-cover"
                />
                <div className="absolute inset-0 bg-linear-to-tr from-purple-600/20 to-pink-600/20"></div>
              </div>


            </motion.div>
          </div>
        </div>
      </section>




    </div>
  )
}