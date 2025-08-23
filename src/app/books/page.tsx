'use client'

import { motion } from 'framer-motion'
import { ExternalLink, Calendar } from 'lucide-react'
import Image from 'next/image'
import { useEffect, useState } from 'react'

interface Book {
  id: number
  title: string
  description: string
  cover_image: string
  amazon_link: string
  publication_date: string
}

export default function BooksPage() {
  const [books, setBooks] = useState<Book[]>([])
  const [loading, setLoading] = useState(true)

  // Fallback data for when database is not available
  const fallbackBooks: Book[] = [
    {
      id: 1,
      title: "The Marketer's Compass",
      description: "A philosophical guide for marketers who refuse to sacrifice authenticity for algorithms. Written for professionals seeking direction in a world of constant change, the book maps a journey toward purpose-driven leadership that creates lasting impact beyond metrics and quarterly results.",
      cover_image: "https://via.placeholder.com/300x400/0ea5e9/ffffff?text=The+Marketer's+Compass",
      amazon_link: "https://amazon.com/marketers-compass",
      publication_date: "2024-01-15"
    }
  ]

  useEffect(() => {
    // Fetch books from API
    const fetchBooks = async () => {
      try {
        const response = await fetch('/api/books')
        if (response.ok) {
          const data = await response.json()
          setBooks(Array.isArray(data) ? data : fallbackBooks)
        } else {
          throw new Error('API not available')
        }
      } catch (error) {
        console.error('Error fetching books, using fallback data:', error)
        setBooks(fallbackBooks)
      } finally {
        setLoading(false)
      }
    }

    fetchBooks()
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
            My <span className="gradient-text">Books</span>
          </h1>
          <p className="text-xl text-neutral-600 max-w-3xl mx-auto">
            Sharing insights from 25+ years of building brands and leading teams. 
            Each book is a journey toward purpose-driven leadership and authentic marketing.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {books.map((book, index) => (
            <motion.div
              key={book.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className="card overflow-hidden"
            >
              <div className="relative h-64 w-full">
                <Image
                  src={book.cover_image}
                  alt={book.title}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-neutral-900 mb-3">
                  {book.title}
                </h3>
                <p className="text-neutral-600 mb-4 line-clamp-3">
                  {book.description}
                </p>
                <div className="flex items-center text-sm text-neutral-500 mb-4">
                  <Calendar className="h-4 w-4 mr-2" />
                  {new Date(book.publication_date).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long'
                  })}
                </div>
                <a
                  href={book.amazon_link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary w-full text-center inline-flex items-center justify-center"
                >
                  Get on Amazon
                  <ExternalLink className="ml-2 h-4 w-4" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Featured Book Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-20 bg-gradient-to-r from-primary-50 to-neutral-50 rounded-2xl p-8 lg:p-12"
        >
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="text-3xl font-bold text-neutral-900 mb-4">
                The Marketer's Compass
              </h2>
              <p className="text-lg text-neutral-600 mb-6">
                My latest work - a philosophical guide for marketers who refuse to sacrifice 
                authenticity for algorithms. This book maps a journey toward purpose-driven 
                leadership that creates lasting impact beyond metrics and quarterly results.
              </p>
              <ul className="text-neutral-600 space-y-2 mb-6">
                <li>• 25 years of marketing wisdom</li>
                <li>• Purpose-driven leadership strategies</li>
                <li>• Authentic brand building techniques</li>
                <li>• Beyond algorithm marketing</li>
              </ul>
              <a href="#" className="btn-primary inline-flex items-center">
                Order Now
                <ExternalLink className="ml-2 h-4 w-4" />
              </a>
            </div>
            <div className="relative h-96 lg:h-[500px]">
              <Image
                src="https://via.placeholder.com/400x600/0ea5e9/ffffff?text=The+Marketer's+Compass"
                alt="The Marketer's Compass"
                fill
                className="object-cover rounded-xl shadow-2xl"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
