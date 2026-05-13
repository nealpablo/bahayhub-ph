'use client'

import { motion } from 'framer-motion'
import { Star } from 'lucide-react'

export default function Testimonials() {
  const testimonials = [
    {
      name: 'Maria Santos',
      role: 'Homeowner',
      image: '👩‍💼',
      text: 'BahayHub made finding my dream condo in BGC so easy! The agents were professional and the process was seamless.',
      rating: 5,
    },
    {
      name: 'Juan Dela Cruz',
      role: 'Investor',
      image: '👨‍💼',
      text: 'I found the perfect investment property through BahayHub. Great platform with authentic listings and responsive support.',
      rating: 5,
    },
    {
      name: 'Patricia Reyes',
      role: 'Business Owner',
      image: '👩‍🏫',
      text: 'The commercial space I found here exceeded my expectations. Highly recommended for business expansion projects.',
      rating: 5,
    },
    {
      name: 'Carlos Mendoza',
      role: 'Property Developer',
      image: '👨‍💻',
      text: 'Professional platform with excellent property listings and reliable agents. Perfect for serious buyers and investors.',
      rating: 5,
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
    <section className="py-20 bg-background dark:bg-primary">
      <div className="container-custom">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="section-title">What Our Clients Say</h2>
          <p className="section-subtitle">
            Real testimonials from satisfied property seekers and investors
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              className="glass-card p-8 rounded-2xl"
              variants={itemVariants}
              whileHover={{ y: -5 }}
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="text-4xl">{testimonial.image}</div>
                <div>
                  <h4 className="font-bold text-text dark:text-white">
                    {testimonial.name}
                  </h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {testimonial.role}
                  </p>
                </div>
              </div>

              <div className="flex gap-1 mb-4">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star
                    key={i}
                    size={16}
                    className="fill-accent text-accent"
                  />
                ))}
              </div>

              <p className="text-gray-600 dark:text-gray-300 italic">
                "{testimonial.text}"
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
