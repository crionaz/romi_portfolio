'use client'

import { motion } from 'framer-motion'
import { ChefHat, Palette, Heart, Camera } from 'lucide-react'
import Image from 'next/image'
import { useEffect, useState } from 'react'

interface MyStuff {
  id: number
  title: string
  description: string
  category: string
  image_url: string
  content: string
}

export default function MyStuffsPage() {
  const [stuffs, setStuffs] = useState<MyStuff[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedCategory, setSelectedCategory] = useState('all')

  // Fallback data for when database is not available
  const fallbackStuffs: MyStuff[] = [
    {
      id: 1,
      title: "Homemade Pasta Workshop",
      description: "Creating fresh pasta from scratch - a journey of patience and precision",
      category: "cooking",
      image_url: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=800",
      content: "The art of making pasta begins with understanding the relationship between flour and eggs. It's a meditative process that teaches patience and precision - qualities essential in both cooking and marketing."
    },
    {
      id: 2,
      title: "Abstract Expressionism Study",
      description: "Exploring emotions through bold strokes and vibrant colors",
      category: "painting",
      image_url: "https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=800",
      content: "This painting represents the intersection of passion and purpose. Using bold strokes and vibrant colors, I explore the emotional landscape of creativity and expression."
    }
  ]

  useEffect(() => {
    const fetchStuffs = async () => {
      try {
        const response = await fetch('/api/my-stuffs')
        if (response.ok) {
          const data = await response.json()
          setStuffs(Array.isArray(data) ? data : fallbackStuffs)
        } else {
          throw new Error('API not available')
        }
      } catch (error) {
        console.error('Error fetching my stuffs, using fallback data:', error)
        setStuffs(fallbackStuffs)
      } finally {
        setLoading(false)
      }
    }

    fetchStuffs()
  }, [])

  const categories = ['all', ...Array.from(new Set(stuffs.map(stuff => stuff.category)))]
  const filteredStuffs = selectedCategory === 'all' 
    ? stuffs 
    : stuffs.filter(stuff => stuff.category === selectedCategory)

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'cooking': return ChefHat
      case 'painting': return Palette
      case 'photography': return Camera
      default: return Heart
    }
  }

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'cooking': return 'bg-orange-100 text-orange-600'
      case 'painting': return 'bg-purple-100 text-purple-600'
      case 'photography': return 'bg-blue-100 text-blue-600'
      default: return 'bg-pink-100 text-pink-600'
    }
  }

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
            My <span className="gradient-text">Personal Passions</span>
          </h1>
          <p className="text-xl text-neutral-600 max-w-3xl mx-auto">
            Beyond marketing and branding, these are the things that feed my soul. 
            Cooking, painting, and other creative endeavors that keep me grounded and inspired.
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          {categories.map((category) => {
            const Icon = getCategoryIcon(category)
            return (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-3 rounded-full font-medium transition-all flex items-center gap-2 ${
                  selectedCategory === category
                    ? 'bg-primary-600 text-white'
                    : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200'
                }`}
              >
                <Icon className="h-4 w-4" />
                {category.charAt(0).toUpperCase() + category.slice(1)}
              </button>
            )
          })}
        </motion.div>

        {/* Stuffs Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {filteredStuffs.map((stuff, index) => {
            const Icon = getCategoryIcon(stuff.category)
            const colorClass = getCategoryColor(stuff.category)
            
            return (
              <motion.div
                key={stuff.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className="card overflow-hidden"
              >
                <div className="relative h-64 w-full">
                  <Image
                    src={stuff.image_url}
                    alt={stuff.title}
                    fill
                    className="object-cover"
                  />
                  <div className={`absolute top-4 left-4 p-3 rounded-full ${colorClass}`}>
                    <Icon className="h-5 w-5" />
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-xl font-bold text-neutral-900">
                      {stuff.title}
                    </h3>
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${colorClass}`}>
                      {stuff.category}
                    </span>
                  </div>
                  <p className="text-neutral-600 mb-4">
                    {stuff.description}
                  </p>
                  <p className="text-neutral-700 leading-relaxed">
                    {stuff.content}
                  </p>
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Personal Note */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-20 card p-8 lg:p-12 text-center"
        >
          <h2 className="text-3xl font-bold text-neutral-900 mb-6">
            The Human Behind the Brand
          </h2>
          <div className="max-w-4xl mx-auto text-lg text-neutral-600 leading-relaxed space-y-4">
            <p>
              While I spend my days building brands and crafting marketing strategies, 
              these personal passions remind me that the best ideas often come from the most unexpected places.
            </p>
            <p>
              Cooking teaches patience and the importance of quality ingredients - much like building a brand. 
              Painting allows for creative expression without metrics or KPIs. 
              Each hobby feeds back into my professional work, making me a more well-rounded marketer and human being.
            </p>
            <p>
              After all, authentic marketing comes from authentic people. 
              These are the experiences that make me who I am.
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
