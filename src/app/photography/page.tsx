'use client'

import { motion } from 'framer-motion'
import { MapPin, Calendar } from 'lucide-react'
import Image from 'next/image'
import { useEffect, useState } from 'react'

interface Photo {
  id: number
  title: string
  description: string
  image_url: string
  category: string
  taken_date: string
  location: string
}

export default function PhotographyPage() {
  const [photos, setPhotos] = useState<Photo[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedCategory, setSelectedCategory] = useState('all')

  // Fallback data for when database is not available
  const fallbackPhotos: Photo[] = [
    {
      id: 1,
      title: "Urban Landscapes",
      description: "Capturing the essence of modern cityscapes",
      image_url: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=800",
      category: "Urban",
      taken_date: "2023-12-01",
      location: "New York City"
    },
    {
      id: 2,
      title: "Nature's Palette",
      description: "The vibrant colors of autumn in the mountains",
      image_url: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800",
      category: "Nature",
      taken_date: "2023-10-15",
      location: "Rocky Mountains"
    }
  ]

  useEffect(() => {
    const fetchPhotos = async () => {
      try {
        const response = await fetch('/api/photography')
        if (response.ok) {
          const data = await response.json()
          setPhotos(Array.isArray(data) ? data : fallbackPhotos)
        } else {
          throw new Error('API not available')
        }
      } catch (error) {
        console.error('Error fetching photos, using fallback data:', error)
        setPhotos(fallbackPhotos)
      } finally {
        setLoading(false)
      }
    }

    fetchPhotos()
  }, [])

  const categories = ['all', ...Array.from(new Set(photos.map(photo => photo.category)))]
  const filteredPhotos = selectedCategory === 'all' 
    ? photos 
    : photos.filter(photo => photo.category === selectedCategory)

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary-600"></div>
      </div>
    )
  }

  return (
    <div className="min-h-screen section-padding">
      <div className="container-max">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl font-bold text-neutral-900 mb-6">
            My <span className="gradient-text">Photography</span>
          </h1>
          <p className="text-xl text-neutral-600 max-w-3xl mx-auto">
            Capturing moments, emotions, and the beauty of the world around us. 
            Each photograph tells a story, freezes a moment in time.
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-2 rounded-full font-medium transition-all ${
                selectedCategory === category
                  ? 'bg-primary-600 text-white'
                  : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200'
              }`}
            >
              {category.charAt(0).toUpperCase() + category.slice(1)}
            </button>
          ))}
        </motion.div>

        {/* Photo Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPhotos.map((photo, index) => (
            <motion.div
              key={photo.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className="card overflow-hidden group"
            >
              <div className="relative h-64 w-full overflow-hidden">
                <Image
                  src={photo.image_url}
                  alt={photo.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-neutral-900 mb-2">
                  {photo.title}
                </h3>
                <p className="text-neutral-600 mb-4">
                  {photo.description}
                </p>
                <div className="flex items-center justify-between text-sm text-neutral-500">
                  <div className="flex items-center">
                    <MapPin className="h-4 w-4 mr-1" />
                    {photo.location}
                  </div>
                  <div className="flex items-center">
                    <Calendar className="h-4 w-4 mr-1" />
                    {new Date(photo.taken_date).toLocaleDateString()}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Equipment & Philosophy */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-20 grid lg:grid-cols-2 gap-12"
        >
          <div className="card p-8">
            <h2 className="text-2xl font-bold text-neutral-900 mb-4">
              My Photography Philosophy
            </h2>
            <p className="text-neutral-600 mb-4">
              Photography, like marketing, is about capturing authentic moments and telling compelling stories. 
              Each frame is an opportunity to convey emotion, create connection, and preserve memories.
            </p>
            <p className="text-neutral-600">
              I believe in the power of natural light, genuine expressions, and the beauty found in everyday moments. 
              Whether it's a bustling cityscape or a quiet natural scene, there's always a story waiting to be told.
            </p>
          </div>
          
          <div className="card p-8">
            <h2 className="text-2xl font-bold text-neutral-900 mb-4">
              Equipment & Techniques
            </h2>
            <ul className="text-neutral-600 space-y-2">
              <li>• Canon EOS R5 with various prime lenses</li>
              <li>• Focus on natural lighting and composition</li>
              <li>• Street photography and landscape work</li>
              <li>• Post-processing with Lightroom and Photoshop</li>
              <li>• Film photography for special projects</li>
            </ul>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
