'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Property } from '@/data/properties'
import { formatPrice, formatArea } from '@/lib/utils'
import { Heart, MapPin, Bed, Bath, Square } from 'lucide-react'
import { motion } from 'framer-motion'

export default function PropertyCard({ property }: { property: Property }) {
  const [isFavorite, setIsFavorite] = useState(false)

  const toggleFavorite = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()

    const favorites = JSON.parse(localStorage.getItem('favorites') || '[]')
    if (isFavorite) {
      const index = favorites.indexOf(property.id)
      if (index > -1) favorites.splice(index, 1)
    } else {
      favorites.push(property.id)
    }
    localStorage.setItem('favorites', JSON.stringify(favorites))
    setIsFavorite(!isFavorite)
  }

  return (
    <Link href={`/properties/${property.id}`}>
      <motion.div
        className="group cursor-pointer h-full"
        whileHover={{ y: -8 }}
        transition={{ duration: 0.3 }}
      >
        <div className="glass-card overflow-hidden h-full flex flex-col hover:shadow-2xl transition-all duration-300">
          {/* Image Container */}
          <div className="relative w-full h-64 overflow-hidden bg-gray-200 dark:bg-gray-700">
            <Image
              src={property.featuredImage}
              alt={property.title}
              fill
              className="object-cover group-hover:scale-110 transition-transform duration-300"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />

            {/* Status Badge */}
            <div className="absolute top-4 left-4">
              <span
                className={`px-3 py-1 rounded-full text-sm font-semibold text-white ${
                  property.status === 'For Sale'
                    ? 'bg-green-500'
                    : 'bg-blue-500'
                }`}
              >
                {property.status}
              </span>
            </div>

            {/* Favorite Button */}
            <button
              onClick={toggleFavorite}
              className="absolute top-4 right-4 p-2 bg-white/20 hover:bg-white/40 backdrop-blur-md rounded-full transition-all duration-300"
            >
              <Heart
                size={20}
                className={`transition-colors ${
                  isFavorite
                    ? 'fill-red-500 text-red-500'
                    : 'text-white'
                }`}
              />
            </button>

            {/* Price Overlay */}
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
              <p className="text-accent text-2xl font-bold">
                {formatPrice(property.price)}
              </p>
            </div>
          </div>

          {/* Content */}
          <div className="flex-1 p-6 flex flex-col">
            <h3 className="text-xl font-bold text-text dark:text-white mb-2 line-clamp-2 group-hover:text-accent transition-colors">
              {property.title}
            </h3>

            {/* Location */}
            <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400 mb-4">
              <MapPin size={16} />
              <p className="text-sm line-clamp-1">{property.location}</p>
            </div>

            {/* Details Grid */}
            <div className="grid grid-cols-3 gap-3 mb-4 pb-4 border-b border-gray-200 dark:border-gray-700">
              {property.bedrooms > 0 && (
                <div className="text-center">
                  <p className="font-bold text-text dark:text-white">
                    {property.bedrooms}
                  </p>
                  <p className="text-xs text-gray-600 dark:text-gray-400 flex items-center justify-center gap-1">
                    <Bed size={12} /> Beds
                  </p>
                </div>
              )}
              {property.bathrooms > 0 && (
                <div className="text-center">
                  <p className="font-bold text-text dark:text-white">
                    {property.bathrooms}
                  </p>
                  <p className="text-xs text-gray-600 dark:text-gray-400 flex items-center justify-center gap-1">
                    <Bath size={12} /> Baths
                  </p>
                </div>
              )}
              <div className="text-center">
                <p className="font-bold text-text dark:text-white">
                  {formatArea(property.floorArea)}
                </p>
                <p className="text-xs text-gray-600 dark:text-gray-400 flex items-center justify-center gap-1">
                  <Square size={12} /> Area
                </p>
              </div>
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-2 mb-4">
              {property.tags.slice(0, 2).map((tag) => (
                <span
                  key={tag}
                  className="text-xs px-2 py-1 bg-accent/10 text-accent rounded-full"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* View Button */}
            <button className="mt-auto btn-primary w-full text-center">
              View Details
            </button>
          </div>
        </div>
      </motion.div>
    </Link>
  )
}
