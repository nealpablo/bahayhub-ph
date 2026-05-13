'use client'

import { useState, useMemo, useEffect } from 'react'
import { properties, Property } from '@/data/properties'
import PropertyCard from '@/components/PropertyCard'
import { motion } from 'framer-motion'
import { Filter, ChevronDown } from 'lucide-react'

const ITEMS_PER_PAGE = 12

export default function PropertiesPage() {
  const [filteredProperties, setFilteredProperties] = useState<Property[]>(properties)
  const [currentPage, setCurrentPage] = useState(1)
  const [sortBy, setSortBy] = useState<string>('newest')
  const [filters, setFilters] = useState({
    location: '',
    propertyType: '',
    status: '',
    minPrice: '',
    maxPrice: '',
  })
  const [isOpen, setIsOpen] = useState(false)

  // Get unique values for filters
  const locations = Array.from(new Set(properties.map((p) => p.location)))
  const propertyTypes = Array.from(new Set(properties.map((p) => p.propertyType)))

  // Apply filters and sorting
  useEffect(() => {
    let result = properties.filter((property) => {
      if (filters.location && property.location !== filters.location) return false
      if (filters.propertyType && property.propertyType !== filters.propertyType)
        return false
      if (filters.status && property.status !== filters.status) return false
      if (filters.minPrice && property.price < parseInt(filters.minPrice))
        return false
      if (filters.maxPrice && property.price > parseInt(filters.maxPrice))
        return false
      return true
    })

    // Sort
    switch (sortBy) {
      case 'price-low':
        result.sort((a, b) => a.price - b.price)
        break
      case 'price-high':
        result.sort((a, b) => b.price - a.price)
        break
      case 'newest':
        result.sort((a, b) => b.id.localeCompare(a.id))
        break
      case 'oldest':
        result.sort((a, b) => a.id.localeCompare(b.id))
        break
    }

    setFilteredProperties(result)
    setCurrentPage(1)
  }, [filters, sortBy])

  // Pagination
  const totalPages = Math.ceil(filteredProperties.length / ITEMS_PER_PAGE)
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE
  const endIndex = startIndex + ITEMS_PER_PAGE
  const currentProperties = filteredProperties.slice(startIndex, endIndex)

  const handleFilterChange = (key: string, value: string) => {
    setFilters((prev) => ({ ...prev, [key]: value }))
  }

  const resetFilters = () => {
    setFilters({
      location: '',
      propertyType: '',
      status: '',
      minPrice: '',
      maxPrice: '',
    })
    setSortBy('newest')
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
          <h1 className="section-title">Browse Properties</h1>
          <p className="section-subtitle">
            Find {filteredProperties.length} properties matching your criteria
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar Filters */}
          <motion.div
            className="lg:col-span-1"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="glass-card p-6 rounded-2xl sticky top-28">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-bold flex items-center gap-2">
                  <Filter size={20} />
                  Filters
                </h3>
                <button
                  onClick={resetFilters}
                  className="text-accent hover:text-accent/80 text-sm font-semibold"
                >
                  Reset
                </button>
              </div>

              <div className="space-y-6">
                {/* Location */}
                <div>
                  <label className="block text-sm font-semibold mb-2">
                    Location
                  </label>
                  <select
                    value={filters.location}
                    onChange={(e) => handleFilterChange('location', e.target.value)}
                    className="w-full px-3 py-2 rounded-lg bg-white/10 dark:bg-white/5 border border-white/20 text-text dark:text-white focus:outline-none focus:ring-2 focus:ring-accent"
                  >
                    <option value="">All Locations</option>
                    {locations.map((loc) => (
                      <option key={loc} value={loc}>
                        {loc}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Property Type */}
                <div>
                  <label className="block text-sm font-semibold mb-2">
                    Property Type
                  </label>
                  <select
                    value={filters.propertyType}
                    onChange={(e) =>
                      handleFilterChange('propertyType', e.target.value)
                    }
                    className="w-full px-3 py-2 rounded-lg bg-white/10 dark:bg-white/5 border border-white/20 text-text dark:text-white focus:outline-none focus:ring-2 focus:ring-accent"
                  >
                    <option value="">All Types</option>
                    {propertyTypes.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Status */}
                <div>
                  <label className="block text-sm font-semibold mb-2">
                    Status
                  </label>
                  <select
                    value={filters.status}
                    onChange={(e) => handleFilterChange('status', e.target.value)}
                    className="w-full px-3 py-2 rounded-lg bg-white/10 dark:bg-white/5 border border-white/20 text-text dark:text-white focus:outline-none focus:ring-2 focus:ring-accent"
                  >
                    <option value="">All Status</option>
                    <option value="For Sale">For Sale</option>
                    <option value="For Rent">For Rent</option>
                  </select>
                </div>

                {/* Price Range */}
                <div>
                  <label className="block text-sm font-semibold mb-3">
                    Price Range (PHP)
                  </label>
                  <div className="space-y-2">
                    <input
                      type="number"
                      placeholder="Min Price"
                      value={filters.minPrice}
                      onChange={(e) =>
                        handleFilterChange('minPrice', e.target.value)
                      }
                      className="w-full px-3 py-2 rounded-lg bg-white/10 dark:bg-white/5 border border-white/20 text-text dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-accent text-sm"
                    />
                    <input
                      type="number"
                      placeholder="Max Price"
                      value={filters.maxPrice}
                      onChange={(e) =>
                        handleFilterChange('maxPrice', e.target.value)
                      }
                      className="w-full px-3 py-2 rounded-lg bg-white/10 dark:bg-white/5 border border-white/20 text-text dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-accent text-sm"
                    />
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Main Content */}
          <motion.div
            className="lg:col-span-3"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {/* Sort and View Options */}
            <div className="flex items-center justify-between mb-8">
              <p className="text-gray-600 dark:text-gray-400">
                Showing {startIndex + 1}-{Math.min(endIndex, filteredProperties.length)} of{' '}
                {filteredProperties.length} properties
              </p>
              <div>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="px-4 py-2 rounded-lg bg-white/10 dark:bg-white/5 border border-white/20 text-text dark:text-white focus:outline-none focus:ring-2 focus:ring-accent"
                >
                  <option value="newest">Newest First</option>
                  <option value="oldest">Oldest First</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                </select>
              </div>
            </div>

            {/* Properties Grid */}
            {currentProperties.length > 0 ? (
              <>
                <motion.div
                  className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.6 }}
                >
                  {currentProperties.map((property) => (
                    <PropertyCard key={property.id} property={property} />
                  ))}
                </motion.div>

                {/* Pagination */}
                {totalPages > 1 && (
                  <div className="flex items-center justify-center gap-2">
                    <button
                      onClick={() =>
                        setCurrentPage(Math.max(1, currentPage - 1))
                      }
                      disabled={currentPage === 1}
                      className="px-4 py-2 rounded-lg bg-accent hover:bg-yellow-500 disabled:opacity-50 disabled:cursor-not-allowed text-primary font-semibold transition-all"
                    >
                      Previous
                    </button>

                    {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                      (page) => (
                        <button
                          key={page}
                          onClick={() => setCurrentPage(page)}
                          className={`w-10 h-10 rounded-lg font-semibold transition-all ${
                            currentPage === page
                              ? 'bg-accent text-primary'
                              : 'bg-white/10 dark:bg-white/5 border border-white/20 text-text dark:text-white hover:bg-accent hover:text-primary'
                          }`}
                        >
                          {page}
                        </button>
                      )
                    )}

                    <button
                      onClick={() =>
                        setCurrentPage(Math.min(totalPages, currentPage + 1))
                      }
                      disabled={currentPage === totalPages}
                      className="px-4 py-2 rounded-lg bg-accent hover:bg-yellow-500 disabled:opacity-50 disabled:cursor-not-allowed text-primary font-semibold transition-all"
                    >
                      Next
                    </button>
                  </div>
                )}
              </>
            ) : (
              <div className="text-center py-20">
                <p className="text-xl text-gray-600 dark:text-gray-400">
                  No properties found matching your criteria.
                </p>
                <button
                  onClick={resetFilters}
                  className="btn-primary mt-6"
                >
                  Clear Filters
                </button>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  )
}
