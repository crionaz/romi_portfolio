'use client'

import { motion } from 'framer-motion'
import { ExternalLink, Calendar, ArrowRight } from 'lucide-react'
import Image from 'next/image'
import { useEffect, useState } from 'react'

interface Article {
  id: number
  title: string
  excerpt: string
  content: string
  featured_image: string
  published_date: string
  external_link: string
}

export default function ArticlesPage() {
  const [articles, setArticles] = useState<Article[]>([])
  const [loading, setLoading] = useState(true)

  // Fallback data for when database is not available
  const fallbackArticles: Article[] = [
    {
      id: 1,
      title: "Building Authentic Brands in the Digital Age",
      excerpt: "How to maintain brand authenticity while navigating the complex digital landscape.",
      content: "In today's digital world, maintaining brand authenticity is more challenging than ever...",
      featured_image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800",
      published_date: "2024-02-01",
      external_link: "https://example.com/article1"
    },
    {
      id: 2,
      title: "The Future of Marketing: Beyond Algorithms",
      excerpt: "Exploring human-centered marketing approaches that go beyond data-driven strategies.",
      content: "While algorithms and data analytics have revolutionized marketing...",
      featured_image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800",
      published_date: "2024-01-20",
      external_link: "https://example.com/article2"
    }
  ]

  useEffect(() => {
    const fetchArticles = async () => {
      try {
        const response = await fetch('/api/articles')
        if (response.ok) {
          const data = await response.json()
          setArticles(Array.isArray(data) ? data : fallbackArticles)
        } else {
          throw new Error('API not available')
        }
      } catch (error) {
        console.error('Error fetching articles, using fallback data:', error)
        setArticles(fallbackArticles)
      } finally {
        setLoading(false)
      }
    }

    fetchArticles()
  }, [])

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
            My <span className="gradient-text">Articles</span>
          </h1>
          <p className="text-xl text-neutral-600 max-w-3xl mx-auto">
            Thoughts on marketing, branding, leadership, and the art of building authentic connections. 
            Insights from the trenches of brand building and entrepreneurship.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {articles.map((article, index) => (
            <motion.div
              key={article.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className="card overflow-hidden group"
            >
              <div className="relative h-48 w-full overflow-hidden">
                <Image
                  src={article.featured_image}
                  alt={article.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-6">
                <div className="flex items-center text-sm text-neutral-500 mb-3">
                  <Calendar className="h-4 w-4 mr-2" />
                  {new Date(article.published_date).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  })}
                </div>
                <h3 className="text-xl font-bold text-neutral-900 mb-3 group-hover:text-primary-600 transition-colors">
                  {article.title}
                </h3>
                <p className="text-neutral-600 mb-4 line-clamp-3">
                  {article.excerpt}
                </p>
                <a
                  href={article.external_link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center text-primary-600 hover:text-primary-700 font-medium"
                >
                  Read More
                  <ArrowRight className="ml-2 h-4 w-4" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Newsletter Signup */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-20 bg-gradient-to-r from-primary-600 to-primary-700 rounded-2xl p-8 lg:p-12 text-center text-white"
        >
          <h2 className="text-3xl font-bold mb-4">
            Stay Updated
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Get my latest thoughts on marketing, branding, and leadership delivered to your inbox.
          </p>
          <div className="max-w-md mx-auto flex gap-4">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 rounded-lg text-neutral-900 placeholder-neutral-500 focus:outline-none focus:ring-2 focus:ring-white"
            />
            <button className="bg-white text-primary-600 px-6 py-3 rounded-lg font-medium hover:bg-neutral-100 transition-colors">
              Subscribe
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
