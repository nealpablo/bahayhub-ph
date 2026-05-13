'use client'

import { motion } from 'framer-motion'
import { CheckCircle, Users, MapPin, TrendingUp } from 'lucide-react'

export default function WhyChoose() {
  const features = [
    {
      icon: CheckCircle,
      title: 'Trusted Listings',
      description: 'All properties are verified and authenticated for your peace of mind',
    },
    {
      icon: Users,
      title: 'Verified Agents',
      description: 'Licensed and experienced real estate professionals at your service',
    },
    {
      icon: MapPin,
      title: 'Prime Locations',
      description: 'Access to the most sought-after locations across the Philippines',
    },
    {
      icon: TrendingUp,
      title: 'Affordable Investments',
      description: 'Competitive prices with flexible payment options for everyone',
    },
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
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8 },
    },
  }

  return (
    <section className="py-20 bg-white dark:bg-secondary">
      <div className="container-custom">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="section-title">Why Choose BahayHub PH?</h2>
          <p className="section-subtitle">
            Experience the difference with our premium real estate platform
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <motion.div
                key={index}
                className="p-8 glass-card hover:shadow-xl transition-all duration-300"
                variants={itemVariants}
                whileHover={{ y: -5 }}
              >
                <Icon className="w-12 h-12 text-accent mb-4" />
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-gray-600 dark:text-gray-400">
                  {feature.description}
                </p>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
