'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'

export default function PropertyCategories() {
  const categories = [
    { name: 'Condominiums', icon: '🏢', color: 'from-blue-500 to-blue-600' },
    { name: 'House & Lot', icon: '🏠', color: 'from-green-500 to-green-600' },
    { name: 'Commercial', icon: '🏪', color: 'from-purple-500 to-purple-600' },
    { name: 'Beach Properties', icon: '🏖️', color: 'from-orange-500 to-orange-600' },
    { name: 'Farm Lots', icon: '🌾', color: 'from-yellow-500 to-yellow-600' },
    { name: 'Luxury Villas', icon: '✨', color: 'from-pink-500 to-pink-600' },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.5 },
    },
  }

  return (
    <section className="py-20 bg-background dark:bg-primary">
      <div className="container-custom">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="section-title">Property Categories</h2>
          <p className="section-subtitle">
            Browse properties by type and find exactly what you're looking for
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {categories.map((category, index) => (
            <motion.div key={index} variants={itemVariants}>
              <Link href={`/properties?type=${category.name.split(' ')[0]}`}>
                <div
                  className={`
                    relative overflow-hidden rounded-2xl p-8 h-48
                    bg-gradient-to-br ${category.color} text-white
                    cursor-pointer group hover:shadow-2xl transition-all duration-300
                    flex flex-col items-center justify-center text-center
                  `}
                >
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-all duration-300" />
                  <div className="relative z-10">
                    <p className="text-5xl mb-3">{category.icon}</p>
                    <h3 className="text-2xl font-bold mb-2">{category.name}</h3>
                    <p className="text-sm text-white/90">
                      Explore →
                    </p>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
