'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'

export default function TopLocations() {
  const locations = [
    { name: 'Makati', properties: 45, image: 'https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=500&h=400&fit=crop' },
    { name: 'BGC', properties: 38, image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=500&h=400&fit=crop' },
    { name: 'Quezon City', properties: 52, image: 'https://images.unsplash.com/photo-1449844908441-8829872d2607?w=500&h=400&fit=crop' },
    { name: 'Cebu', properties: 28, image: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=500&h=400&fit=crop' },
    { name: 'Davao', properties: 21, image: 'https://images.unsplash.com/photo-1516528039456-d4ab165e3b91?w=500&h=400&fit=crop' },
    { name: 'Tagaytay', properties: 35, image: 'https://images.unsplash.com/photo-1473621038104-56fab8116d8d?w=500&h=400&fit=crop' },
    { name: 'Pampanga', properties: 19, image: 'https://images.unsplash.com/photo-1489881926306-f6a4b6eb6248?w=500&h=400&fit=crop' },
    { name: 'Palawan', properties: 42, image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=500&h=400&fit=crop' },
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
          <h2 className="section-title">Top Locations</h2>
          <p className="section-subtitle">
            Explore our most popular destinations across the Philippines
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {locations.map((location, index) => (
            <motion.div key={index} variants={itemVariants}>
              <Link href={`/properties?location=${location.name}`}>
                <div className="relative overflow-hidden rounded-2xl h-56 group cursor-pointer">
                  <div
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-300 group-hover:scale-110"
                    style={{ backgroundImage: `url(${location.image})` }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white">
                    <h3 className="text-2xl font-bold mb-2">{location.name}</h3>
                    <p className="text-accent text-lg font-semibold">
                      {location.properties} Properties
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
