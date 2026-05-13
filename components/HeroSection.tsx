'use client'

import { useState } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { Search, MapPin, Home, DollarSign } from 'lucide-react'

export default function HeroSection() {
  const [location, setLocation] = useState('')
  const [propertyType, setPropertyType] = useState('')
  const [budget, setBudget] = useState('')

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    const params = new URLSearchParams()
    if (location) params.append('location', location)
    if (propertyType) params.append('type', propertyType)
    if (budget) params.append('budget', budget)
    window.location.href = `/properties?${params.toString()}`
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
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
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            'url(https://images.unsplash.com/photo-1512917774080-9264f475eabf?w=1920&h=1080&fit=crop)',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/20" />
      </div>

      {/* Content */}
      <motion.div
        className="relative z-10 container-custom text-center"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.h1
          className="text-5xl md:text-7xl font-bold text-white mb-6"
          variants={itemVariants}
        >
          Find Your Dream <span className="text-accent">Home</span> in the Philippines
        </motion.h1>

        <motion.p
          className="text-xl md:text-2xl text-gray-200 mb-12 max-w-2xl mx-auto"
          variants={itemVariants}
        >
          Discover premium properties, from luxury condos to beachfront villas. Your perfect
          property awaits.
        </motion.p>

        {/* Search Bar */}
        <motion.form
          onSubmit={handleSearch}
          className="glass-card p-8 rounded-2xl max-w-4xl mx-auto mb-8"
          variants={itemVariants}
        >
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <label className="flex items-center gap-2 text-gray-200 mb-2">
                <MapPin size={18} />
                Location
              </label>
              <input
                type="text"
                placeholder="City or area"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-accent"
              />
            </div>

            <div>
              <label className="flex items-center gap-2 text-gray-200 mb-2">
                <Home size={18} />
                Property Type
              </label>
              <select
                value={propertyType}
                onChange={(e) => setPropertyType(e.target.value)}
                className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white focus:outline-none focus:ring-2 focus:ring-accent"
              >
                <option value="">All Types</option>
                <option value="Condo">Condo</option>
                <option value="House">House</option>
                <option value="Villa">Villa</option>
                <option value="Commercial">Commercial</option>
                <option value="Farm">Farm</option>
                <option value="Lot">Lot</option>
              </select>
            </div>

            <div>
              <label className="flex items-center gap-2 text-gray-200 mb-2">
                <DollarSign size={18} />
                Max Budget
              </label>
              <input
                type="number"
                placeholder="e.g., 50000000"
                value={budget}
                onChange={(e) => setBudget(e.target.value)}
                className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-accent"
              />
            </div>

            <div className="flex items-end">
              <button
                type="submit"
                className="w-full btn-primary flex items-center justify-center gap-2"
              >
                <Search size={18} />
                Search
              </button>
            </div>
          </div>
        </motion.form>

        {/* CTA Button */}
        <motion.div variants={itemVariants}>
          <Link
            href="/properties"
            className="inline-block btn-primary text-lg mt-8"
          >
            Explore All Properties →
          </Link>
        </motion.div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white rounded-full mt-2" />
        </div>
      </motion.div>
    </section>
  )
}
