'use client'

import { use, useState, useEffect } from 'react'
import { properties } from '@/data/properties'
import Image from 'next/image'
import Link from 'next/link'
import {
  MapPin,
  Bed,
  Bath,
  Square,
  Home,
  Heart,
  Share2,
  Phone,
  Mail,
  Calendar,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react'
import { formatPrice, formatArea } from '@/lib/utils'
import { motion } from 'framer-motion'
import PropertyCard from '@/components/PropertyCard'

interface PageProps {
  params: Promise<{
    id: string
  }>
}

export default function PropertyDetailsPage({ params }: PageProps) {
  const { id } = use(params)
  const [isFavorite, setIsFavorite] = useState(false)
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const [bedrooms, setBedrooms] = useState(1)
  const [loanYears, setLoanYears] = useState(20)

  const property = properties.find((p) => p.id === id)
  const relatedProperties = properties
    .filter(
      (p) =>
        p.propertyType === property?.propertyType &&
        p.id !== property?.id
    )
    .slice(0, 3)

  useEffect(() => {
    const favorites = JSON.parse(localStorage.getItem('favorites') || '[]')
    setIsFavorite(favorites.includes(id))
  }, [id])

  if (!property) {
    return (
      <div className="min-h-screen bg-background dark:bg-primary flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">Property Not Found</h1>
          <Link href="/properties" className="btn-primary">
            Back to Properties
          </Link>
        </div>
      </div>
    )
  }

  const allImages = [property.featuredImage, ...property.galleryImages]

  const handleToggleFavorite = () => {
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

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % allImages.length)
  }

  const prevImage = () => {
    setCurrentImageIndex((prev) =>
      prev === 0 ? allImages.length - 1 : prev - 1
    )
  }

  // Mortgage calculator
  const monthlyRate = 0.065 / 12 // Approximate 6.5% annual rate
  const numPayments = loanYears * 12
  const monthlyPayment =
    (property.price * monthlyRate * Math.pow(1 + monthlyRate, numPayments)) /
    (Math.pow(1 + monthlyRate, numPayments) - 1)

  return (
    <div className="min-h-screen bg-background dark:bg-primary py-12">
      <div className="container-custom">
        {/* Breadcrumb */}
        <motion.div
          className="mb-8 flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <Link href="/" className="hover:text-accent">
            Home
          </Link>
          <span>/</span>
          <Link href="/properties" className="hover:text-accent">
            Properties
          </Link>
          <span>/</span>
          <span className="text-accent">{property.title}</span>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <motion.div
            className="lg:col-span-2"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            {/* Image Gallery */}
            <div className="mb-8">
              <div className="relative w-full h-[500px] rounded-2xl overflow-hidden group bg-gray-200 dark:bg-gray-700">
                <Image
                  src={allImages[currentImageIndex]}
                  alt={property.title}
                  fill
                  className="object-cover"
                  priority
                />

                {/* Navigation Buttons */}
                <button
                  onClick={prevImage}
                  className="absolute left-4 top-1/2 -translate-y-1/2 p-2 bg-white/80 hover:bg-white rounded-full transition-all opacity-0 group-hover:opacity-100 z-10"
                >
                  <ChevronLeft size={24} className="text-primary" />
                </button>

                <button
                  onClick={nextImage}
                  className="absolute right-4 top-1/2 -translate-y-1/2 p-2 bg-white/80 hover:bg-white rounded-full transition-all opacity-0 group-hover:opacity-100 z-10"
                >
                  <ChevronRight size={24} className="text-primary" />
                </button>

                {/* Counter */}
                <div className="absolute bottom-4 right-4 bg-black/60 text-white px-3 py-1 rounded-full text-sm">
                  {currentImageIndex + 1} / {allImages.length}
                </div>
              </div>

              {/* Thumbnail Gallery */}
              <div className="flex gap-2 mt-4 overflow-x-auto pb-2">
                {allImages.map((img, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentImageIndex(index)}
                    className={`relative w-20 h-20 flex-shrink-0 rounded-lg overflow-hidden border-2 transition-all ${
                      currentImageIndex === index
                        ? 'border-accent'
                        : 'border-gray-300 dark:border-gray-600 hover:border-accent'
                    }`}
                  >
                    <Image
                      src={img}
                      alt={`Gallery ${index + 1}`}
                      fill
                      className="object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Property Info */}
            <div className="glass-card p-8 rounded-2xl mb-8">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h1 className="text-4xl font-bold mb-2">{property.title}</h1>
                  <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                    <MapPin size={18} />
                    {property.location}
                  </div>
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={handleToggleFavorite}
                    className="p-3 bg-white/10 dark:bg-white/5 hover:bg-accent/20 rounded-full transition-all"
                  >
                    <Heart
                      size={24}
                      className={`${
                        isFavorite
                          ? 'fill-red-500 text-red-500'
                          : 'text-gray-600 dark:text-gray-400'
                      }`}
                    />
                  </button>
                  <button className="p-3 bg-white/10 dark:bg-white/5 hover:bg-accent/20 rounded-full transition-all">
                    <Share2 size={24} className="text-gray-600 dark:text-gray-400" />
                  </button>
                </div>
              </div>

              {/* Price and Status */}
              <div className="mb-8 pb-8 border-b border-gray-200 dark:border-gray-700">
                <p className="text-accent text-4xl font-bold mb-2">
                  {formatPrice(property.price)}
                </p>
                <p className="text-lg font-semibold">
                  Status:{' '}
                  <span
                    className={`${
                      property.status === 'For Sale'
                        ? 'text-green-500'
                        : 'text-blue-500'
                    }`}
                  >
                    {property.status}
                  </span>
                </p>
              </div>

              {/* Property Details Grid */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8 pb-8 border-b border-gray-200 dark:border-gray-700">
                {property.bedrooms > 0 && (
                  <div className="text-center">
                    <Bed className="w-8 h-8 mx-auto mb-2 text-accent" />
                    <p className="text-2xl font-bold">{property.bedrooms}</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Bedrooms
                    </p>
                  </div>
                )}

                {property.bathrooms > 0 && (
                  <div className="text-center">
                    <Bath className="w-8 h-8 mx-auto mb-2 text-accent" />
                    <p className="text-2xl font-bold">{property.bathrooms}</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Bathrooms
                    </p>
                  </div>
                )}

                <div className="text-center">
                  <Square className="w-8 h-8 mx-auto mb-2 text-accent" />
                  <p className="text-2xl font-bold">{formatArea(property.floorArea)}</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Floor Area
                  </p>
                </div>

                <div className="text-center">
                  <Home className="w-8 h-8 mx-auto mb-2 text-accent" />
                  <p className="text-2xl font-bold">{formatArea(property.lotArea)}</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Lot Area
                  </p>
                </div>
              </div>

              {/* Description */}
              <div>
                <h3 className="text-xl font-bold mb-4">Description</h3>
                <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-6">
                  {property.description}
                </p>
              </div>
            </div>

            {/* Amenities */}
            <div className="glass-card p-8 rounded-2xl mb-8">
              <h3 className="text-2xl font-bold mb-6">Amenities</h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {property.amenities.map((amenity, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-3 p-4 bg-white/5 dark:bg-white/5 rounded-lg"
                  >
                    <span className="text-accent text-xl">✓</span>
                    <span>{amenity}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Location Map (Placeholder) */}
            <div className="glass-card p-8 rounded-2xl mb-8">
              <h3 className="text-2xl font-bold mb-4">Location</h3>
              <div className="w-full h-96 bg-gray-300 dark:bg-gray-700 rounded-xl flex items-center justify-center">
                <div className="text-center">
                  <MapPin className="w-12 h-12 mx-auto mb-2 text-accent" />
                  <p className="text-gray-600 dark:text-gray-400">
                    Map showing: {property.location}
                  </p>
                  <p className="text-sm text-gray-500 dark:text-gray-500 mt-2">
                    Coordinates: {property.coordinates.lat.toFixed(4)},{' '}
                    {property.coordinates.lng.toFixed(4)}
                  </p>
                </div>
              </div>
            </div>

            {/* Related Properties */}
            {relatedProperties.length > 0 && (
              <div>
                <h3 className="text-2xl font-bold mb-6">Similar Properties</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {relatedProperties.map((prop) => (
                    <PropertyCard key={prop.id} property={prop} />
                  ))}
                </div>
              </div>
            )}
          </motion.div>

          {/* Sidebar */}
          <motion.div
            className="lg:col-span-1"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {/* Agent Card */}
            <div className="glass-card p-6 rounded-2xl mb-8 sticky top-28">
              <div className="mb-6 pb-6 border-b border-gray-200 dark:border-gray-700">
                <div className="text-4xl mb-3">🏢</div>
                <h4 className="text-xl font-bold mb-1">{property.agentName}</h4>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                  Real Estate Agent
                </p>

                <div className="space-y-3">
                  <a
                    href={`tel:${property.agentPhone}`}
                    className="flex items-center gap-3 p-3 bg-accent/10 hover:bg-accent/20 rounded-lg transition-all"
                  >
                    <Phone size={18} className="text-accent" />
                    <span className="text-sm">{property.agentPhone}</span>
                  </a>
                  <a
                    href="mailto:info@bahayhub.ph"
                    className="flex items-center gap-3 p-3 bg-accent/10 hover:bg-accent/20 rounded-lg transition-all"
                  >
                    <Mail size={18} className="text-accent" />
                    <span className="text-sm">Email Agent</span>
                  </a>
                </div>
              </div>

              <button className="btn-primary w-full mb-3">Schedule Viewing</button>
              <button className="btn-secondary w-full">Request Info</button>
            </div>

            {/* Mortgage Calculator */}
            <div className="glass-card p-6 rounded-2xl">
              <h4 className="text-xl font-bold mb-4">Mortgage Calculator</h4>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold mb-2">
                    Loan Term (Years)
                  </label>
                  <select
                    value={loanYears}
                    onChange={(e) => setLoanYears(parseInt(e.target.value))}
                    className="w-full px-3 py-2 rounded-lg bg-white/10 dark:bg-white/5 border border-white/20 text-text dark:text-white focus:outline-none focus:ring-2 focus:ring-accent"
                  >
                    <option value={5}>5 Years</option>
                    <option value={10}>10 Years</option>
                    <option value={15}>15 Years</option>
                    <option value={20}>20 Years</option>
                    <option value={25}>25 Years</option>
                    <option value={30}>30 Years</option>
                  </select>
                </div>

                <div className="p-4 bg-accent/10 rounded-lg">
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                    Monthly Payment
                  </p>
                  <p className="text-2xl font-bold text-accent">
                    {formatPrice(monthlyPayment)}
                  </p>
                  <p className="text-xs text-gray-600 dark:text-gray-400 mt-2">
                    *Approximate estimate at 6.5% annual interest
                  </p>
                </div>

                <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
                  <div className="flex justify-between items-center mb-3">
                    <span className="text-sm">Total Loan Amount</span>
                    <span className="font-semibold">
                      {formatPrice(property.price)}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Total to Pay</span>
                    <span className="font-semibold">
                      {formatPrice(monthlyPayment * numPayments)}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
