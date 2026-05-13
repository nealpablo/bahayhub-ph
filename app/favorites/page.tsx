'use client'

import { useState, useEffect } from 'react'
import { properties } from '@/data/properties'
import PropertyCard from '@/components/PropertyCard'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { Heart } from 'lucide-react'

export default function FavoritesPage() {
  const [favorites, setFavorites] = useState<typeof properties>([])
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    const favoriteIds = JSON.parse(localStorage.getItem('favorites') || '[]')
    const favoriteProperties = properties.filter((p) =>
      favoriteIds.includes(p.id)
    )
    setFavorites(favoriteProperties)
    setIsLoaded(true)
  }, [])

  if (!isLoaded) {
    return <div className="min-h-screen bg-background dark:bg-primary" />
  }

  return (
    <div className="min-h-screen bg-background dark:bg-primary py-20">
      <div className="container-custom">
        <motion.div
          className="mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="section-title flex items-center gap-3">
            <Heart className="text-red-500" />
            My Favorites
          </h1>
          <p className="section-subtitle">
            {favorites.length} property or properties saved
          </p>
        </motion.div>

        {favorites.length > 0 ? (
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
          >
            {favorites.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </motion.div>
        ) : (
          <motion.div
            className="text-center py-20"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
          >
            <Heart className="w-16 h-16 mx-auto mb-6 text-gray-400" />
            <h2 className="text-3xl font-bold mb-3">No Favorites Yet</h2>
            <p className="text-gray-600 dark:text-gray-400 mb-8">
              Start adding properties to your favorites to keep track of your
              favorite listings!
            </p>
            <Link href="/properties" className="btn-primary">
              Browse Properties
            </Link>
          </motion.div>
        )}
      </div>
    </div>
  )
}
