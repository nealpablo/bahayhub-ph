import { motion } from 'framer-motion'
import Link from 'next/link'

export default function About() {
  return (
    <div className="min-h-screen bg-background dark:bg-primary py-20">
      <div className="container-custom">
        {/* Hero Section */}
        <div className="max-w-3xl mx-auto mb-20">
          <h1 className="section-title text-center">About BahayHub PH</h1>
          <p className="section-subtitle text-center">
            Revolutionizing real estate in the Philippines
          </p>
        </div>

        {/* Company Story */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-20">
          <div>
            <h2 className="text-3xl font-bold mb-4">Our Story</h2>
            <p className="text-gray-600 dark:text-gray-400 mb-4 leading-relaxed">
              BahayHub PH was founded with a simple mission: to make finding the perfect property in the Philippines accessible to everyone. We believed that the real estate market needed modernization, transparency, and innovation.
            </p>
            <p className="text-gray-600 dark:text-gray-400 mb-4 leading-relaxed">
              What started as a small initiative has grown into a comprehensive real estate platform serving thousands of property seekers, investors, and agents across the archipelago.
            </p>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
              Today, BahayHub PH stands as a trusted name in the Philippine real estate market, committed to excellence and customer satisfaction.
            </p>
          </div>

          <div className="glass-card p-8 rounded-2xl">
            <h3 className="text-2xl font-bold mb-6">Key Highlights</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <span className="text-accent text-xl">✓</span>
                <div>
                  <p className="font-semibold">500+ Properties</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Listed across the Philippines
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-accent text-xl">✓</span>
                <div>
                  <p className="font-semibold">150+ Agents</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Verified and professional
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-accent text-xl">✓</span>
                <div>
                  <p className="font-semibold">10,000+ Users</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Active in our community
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-accent text-xl">✓</span>
                <div>
                  <p className="font-semibold">24/7 Support</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Available for assistance
                  </p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Mission & Vision */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
          <div className="glass-card p-8 rounded-2xl">
            <h3 className="text-2xl font-bold mb-4">🎯 Our Mission</h3>
            <p className="text-gray-600 dark:text-gray-400">
              To simplify the real estate experience by providing transparent, verified listings and connecting property seekers with trusted agents and investors across the Philippines.
            </p>
          </div>

          <div className="glass-card p-8 rounded-2xl">
            <h3 className="text-2xl font-bold mb-4">👁️ Our Vision</h3>
            <p className="text-gray-600 dark:text-gray-400">
              To be the most trusted and innovative real estate platform in the Philippines, empowering Filipinos to invest in their future through better property access and guidance.
            </p>
          </div>
        </div>

        {/* Values */}
        <div className="mb-20">
          <h2 className="section-title text-center mb-12">Our Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="glass-card p-8 rounded-2xl text-center">
              <p className="text-5xl mb-4">🤝</p>
              <h4 className="text-xl font-bold mb-3">Trust</h4>
              <p className="text-gray-600 dark:text-gray-400">
                We build our platform on transparency and verified information to ensure you make informed decisions.
              </p>
            </div>

            <div className="glass-card p-8 rounded-2xl text-center">
              <p className="text-5xl mb-4">💡</p>
              <h4 className="text-xl font-bold mb-3">Innovation</h4>
              <p className="text-gray-600 dark:text-gray-400">
                We continuously evolve our technology to provide the best user experience in real estate.
              </p>
            </div>

            <div className="glass-card p-8 rounded-2xl text-center">
              <p className="text-5xl mb-4">🎯</p>
              <h4 className="text-xl font-bold mb-3">Excellence</h4>
              <p className="text-gray-600 dark:text-gray-400">
                We pursue excellence in every aspect of our service, from listings to customer support.
              </p>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          <h2 className="text-3xl font-bold mb-6">Ready to Find Your Home?</h2>
          <Link href="/properties" className="btn-primary text-lg">
            Explore Properties Now →
          </Link>
        </div>
      </div>
    </div>
  )
}
