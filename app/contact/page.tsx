'use client'

import { useState } from 'react'
import { Phone, Mail, MapPin, Clock } from 'lucide-react'
import { motion } from 'framer-motion'

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  })

  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitted(true)
    setFormData({
      name: '',
      email: '',
      phone: '',
      subject: '',
      message: '',
    })
    setTimeout(() => setIsSubmitted(false), 5000)
  }

  return (
    <div className="min-h-screen bg-background dark:bg-primary py-20">
      <div className="container-custom">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="section-title">Get In Touch</h1>
          <p className="section-subtitle">
            We'd love to hear from you. Reach out to us anytime!
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          {/* Contact Info Cards */}
          <motion.div
            className="glass-card p-8 rounded-2xl text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <Phone className="w-12 h-12 mx-auto mb-4 text-accent" />
            <h3 className="text-xl font-bold mb-2">Call Us</h3>
            <p className="text-gray-600 dark:text-gray-400 mb-2">
              +63 (2) 7911-1234
            </p>
            <p className="text-sm text-gray-500 dark:text-gray-500">
              Monday - Friday, 9AM - 6PM
            </p>
          </motion.div>

          <motion.div
            className="glass-card p-8 rounded-2xl text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Mail className="w-12 h-12 mx-auto mb-4 text-accent" />
            <h3 className="text-xl font-bold mb-2">Email Us</h3>
            <p className="text-gray-600 dark:text-gray-400 mb-2">
              info@bahayhub.ph
            </p>
            <p className="text-sm text-gray-500 dark:text-gray-500">
              We'll respond within 24 hours
            </p>
          </motion.div>

          <motion.div
            className="glass-card p-8 rounded-2xl text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <MapPin className="w-12 h-12 mx-auto mb-4 text-accent" />
            <h3 className="text-xl font-bold mb-2">Visit Us</h3>
            <p className="text-gray-600 dark:text-gray-400 mb-2">
              Manila, Philippines
            </p>
            <p className="text-sm text-gray-500 dark:text-gray-500">
              By appointment
            </p>
          </motion.div>
        </div>

        {/* Contact Form and Map */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <div className="glass-card p-8 rounded-2xl">
              {isSubmitted && (
                <div className="mb-6 p-4 bg-green-500/20 border border-green-500 rounded-lg text-green-600 dark:text-green-400">
                  ✓ Message sent successfully! We'll get back to you soon.
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-semibold mb-2">
                    Full Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-lg bg-white/10 dark:bg-white/5 border border-white/20 text-text dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-accent"
                    placeholder="Your name"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-lg bg-white/10 dark:bg-white/5 border border-white/20 text-text dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-accent"
                      placeholder="your@email.com"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold mb-2">
                      Phone
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg bg-white/10 dark:bg-white/5 border border-white/20 text-text dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-accent"
                      placeholder="+63 9XX XXX XXXX"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2">
                    Subject
                  </label>
                  <select
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-lg bg-white/10 dark:bg-white/5 border border-white/20 text-text dark:text-white focus:outline-none focus:ring-2 focus:ring-accent"
                  >
                    <option value="">Select a subject</option>
                    <option value="General Inquiry">General Inquiry</option>
                    <option value="Property Info">Property Information</option>
                    <option value="Schedule Viewing">Schedule Viewing</option>
                    <option value="Report Issue">Report Issue</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2">
                    Message
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="w-full px-4 py-3 rounded-lg bg-white/10 dark:bg-white/5 border border-white/20 text-text dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-accent resize-none"
                    placeholder="Tell us more about your inquiry..."
                  />
                </div>

                <button type="submit" className="btn-primary w-full">
                  Send Message
                </button>
              </form>
            </div>
          </motion.div>

          {/* Additional Info */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="space-y-6"
          >
            <div className="glass-card p-8 rounded-2xl">
              <h3 className="text-2xl font-bold mb-4">Business Hours</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-semibold">Monday - Friday</span>
                  <span className="text-gray-600 dark:text-gray-400">
                    9:00 AM - 6:00 PM
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="font-semibold">Saturday</span>
                  <span className="text-gray-600 dark:text-gray-400">
                    10:00 AM - 4:00 PM
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="font-semibold">Sunday</span>
                  <span className="text-gray-600 dark:text-gray-400">
                    Closed
                  </span>
                </div>
              </div>
            </div>

            <div className="glass-card p-8 rounded-2xl">
              <h3 className="text-2xl font-bold mb-4">FAQ</h3>
              <div className="space-y-4">
                <details className="cursor-pointer">
                  <summary className="font-semibold hover:text-accent transition-colors">
                    How do I list my property?
                  </summary>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
                    Contact our team and we'll guide you through the listing process. We ensure all properties are verified and authentic.
                  </p>
                </details>

                <details className="cursor-pointer">
                  <summary className="font-semibold hover:text-accent transition-colors">
                    What are your commission rates?
                  </summary>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
                    Commission rates vary based on property type and location. Contact us for specific details tailored to your needs.
                  </p>
                </details>

                <details className="cursor-pointer">
                  <summary className="font-semibold hover:text-accent transition-colors">
                    Do you handle property management?
                  </summary>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
                    We can connect you with reliable property management services. Contact us for recommendations.
                  </p>
                </details>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
