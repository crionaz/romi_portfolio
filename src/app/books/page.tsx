'use client'

import { motion } from 'framer-motion'
import { ExternalLink, Calendar, Star, BookOpen, Users, Award, ArrowRight } from 'lucide-react'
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
      description: "A philosophical guide for marketers who refuse to sacrifice authenticity for algorithms. Written for professionals seeking direction in a world of constant change, this book maps a journey toward purpose-driven leadership that creates lasting impact beyond metrics and quarterly results.",
      cover_image: "https://m.media-amazon.com/images/I/41RYh5Ke+9L._SY445_SX342_.jpg",
      amazon_link: "https://www.amazon.in/Marketers-Compass-Navigating-Leadership-Branding/dp/B0FL27SXLH",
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
    <div className="min-h-screen">
      {/* Hero Section for Featured Book */}
      <section className="section-padding gradient-bg">
        <div className="container-max">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <div className="inline-flex items-center bg-primary-100 text-primary-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
              📚 Latest Release
            </div>
            <h1 className="text-4xl lg:text-6xl font-bold text-neutral-900 mb-6 leading-tight">
              My <span className="gradient-text">Books</span>
            </h1>
            <p className="text-xl text-neutral-600 max-w-3xl mx-auto">
              Sharing insights from 25+ years of building brands and leading teams
            </p>
          </motion.div>

          {books.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="grid lg:grid-cols-2 gap-12 items-center"
            >
              <div className="space-y-8">
                <div className="space-y-4">
                  <div className="inline-flex items-center bg-orange-100 text-orange-700 px-3 py-1 rounded-full text-sm font-medium">
                    New Release
                  </div>
                  <h2 className="text-3xl lg:text-5xl font-bold text-neutral-900 leading-tight">
                    {books[0].title}
                  </h2>
                  <p className="text-lg text-neutral-600 leading-relaxed">
                    {books[0].description}
                  </p>
                </div>
                
                <div className="flex flex-col sm:flex-row gap-4">
                  <a
                    href={books[0].amazon_link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary inline-flex items-center group"
                  >
                    <BookOpen className="mr-2 h-5 w-5" />
                    Buy Now on Amazon
                    <ExternalLink className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </a>
                  <button className="btn-secondary inline-flex items-center">
                    Read Sample
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </button>
                </div>

                <div className="flex items-center space-x-6 text-sm text-neutral-600">
                  <div className="flex items-center">
                    <Star className="h-5 w-5 text-yellow-400 fill-current" />
                    <span className="ml-1 font-medium">4.8/5 Rating</span>
                  </div>
                  <div className="flex items-center">
                    <Users className="h-5 w-5 text-neutral-400" />
                    <span className="ml-1">500+ Readers</span>
                  </div>
                  <div className="flex items-center">
                    <Award className="h-5 w-5 text-neutral-400" />
                    <span className="ml-1">Bestseller</span>
                  </div>
                </div>
              </div>

              <div className="flex justify-center">
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.8, delay: 0.4 }}
                  className="relative"
                >
                  {/* Background gradient effect */}
                  <div className="absolute inset-0 bg-gradient-to-r from-primary-400 to-orange-400 rounded-xl transform rotate-6 scale-105 opacity-25 blur-sm"></div>
                  
                  {/* Book container with tilt */}
                  <div className="relative z-10 transform rotate-3 hover:rotate-0 transition-transform duration-500">
                    <div className="w-80 h-96 lg:w-96 lg:h-[480px] bg-neutral-900 rounded-xl shadow-2xl p-3 hover:shadow-3xl transition-shadow duration-300">
                      <div className="relative w-full h-full rounded-lg overflow-hidden">
                        <Image
                          src={books[0].cover_image}
                          alt={books[0].title}
                          fill
                          className="object-contain"
                          priority
                        />
                      </div>
                    </div>
                    
                    {/* Shine effect */}
                    <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/20 to-transparent rounded-xl opacity-0 hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          )}
        </div>
      </section>

      {/* About the Book Section */}
      <section className="section-padding bg-neutral-50">
        <div className="container-max">
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <div className="inline-flex items-center bg-primary-100 text-primary-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
                📖 Inside the Book
              </div>
              <h2 className="text-4xl lg:text-5xl font-bold text-neutral-900 mb-6 leading-tight">
                About the <span className="gradient-text">Book</span>
              </h2>
              <p className="text-xl text-neutral-600 max-w-3xl mx-auto">
                Discover what makes this book a must-read for marketers seeking authentic leadership
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
              className="grid lg:grid-cols-2 gap-16 items-center"
            >
              <div className="space-y-8">
                <div className="space-y-6">
                  <p className="text-lg text-neutral-700 leading-relaxed">
                    This book represents the distillation of a 25-year journey—the failures that taught resilience, 
                    the successes that revealed what truly matters, and the daily decisions that shape character.
                  </p>
                  <p className="text-lg text-neutral-700 leading-relaxed">
                    It's an invitation for leaders to develop their own compass and navigate toward their own version 
                    of true north, emphasising service over self-interest, meaning over metrics, and legacy over logos.
                  </p>
                </div>
                
                <div className="grid grid-cols-2 gap-8 pt-6">
                  <div className="text-center p-6 bg-white rounded-xl shadow-sm border border-neutral-100">
                    <div className="text-3xl lg:text-4xl font-bold text-primary-600 mb-2">174+</div>
                    <div className="text-neutral-600 font-medium">Pages</div>
                  </div>
                  <div className="text-center p-6 bg-white rounded-xl shadow-sm border border-neutral-100">
                    <div className="text-3xl lg:text-4xl font-bold text-primary-600 mb-2">25</div>
                    <div className="text-neutral-600 font-medium">Years of Insights</div>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-8 shadow-lg border border-neutral-100">
                <h3 className="text-2xl lg:text-3xl font-bold text-neutral-900 mb-6">What You'll Learn</h3>
                <ul className="space-y-6">
                  <li className="flex items-start">
                    <div className="flex-shrink-0 w-8 h-8 bg-gradient-to-r from-primary-500 to-orange-500 rounded-full flex items-center justify-center mt-1">
                      <div className="w-3 h-3 bg-white rounded-full"></div>
                    </div>
                    <span className="ml-4 text-lg text-neutral-700 leading-relaxed">How to build authentic brands that create lasting impact</span>
                  </li>
                  <li className="flex items-start">
                    <div className="flex-shrink-0 w-8 h-8 bg-gradient-to-r from-primary-500 to-orange-500 rounded-full flex items-center justify-center mt-1">
                      <div className="w-3 h-3 bg-white rounded-full"></div>
                    </div>
                    <span className="ml-4 text-lg text-neutral-700 leading-relaxed">Purpose-driven leadership strategies for modern marketers</span>
                  </li>
                  <li className="flex items-start">
                    <div className="flex-shrink-0 w-8 h-8 bg-gradient-to-r from-primary-500 to-orange-500 rounded-full flex items-center justify-center mt-1">
                      <div className="w-3 h-3 bg-white rounded-full"></div>
                    </div>
                    <span className="ml-4 text-lg text-neutral-700 leading-relaxed">Navigate the tension between authenticity and algorithms</span>
                  </li>
                  <li className="flex items-start">
                    <div className="flex-shrink-0 w-8 h-8 bg-gradient-to-r from-primary-500 to-orange-500 rounded-full flex items-center justify-center mt-1">
                      <div className="w-3 h-3 bg-white rounded-full"></div>
                    </div>
                    <span className="ml-4 text-lg text-neutral-700 leading-relaxed">Create meaningful connections beyond metrics</span>
                  </li>
                </ul>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Additional Books Grid (for when you have multiple books) */}
      {books.length > 1 && (
        <section className="section-padding bg-white">
          <div className="container-max">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl lg:text-4xl font-bold text-neutral-900 mb-4">
                Other Books
              </h2>
              <p className="text-xl text-neutral-600">
                Explore my complete collection
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {books.slice(1).map((book, index) => (
                <motion.div
                  key={book.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="card overflow-hidden group"
                >
                  <div className="relative h-64 w-full overflow-hidden">
                    <Image
                      src={book.cover_image}
                      alt={book.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-neutral-900 mb-3 group-hover:text-primary-600 transition-colors">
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
          </div>
        </section>
      )}

      {/* Purchase CTA Section */}
      <section className="section-padding bg-gradient-to-r from-primary-600 to-orange-600">
        <div className="container-max text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
              Ready to Start Reading?
            </h2>
            <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
              Get your copy today and join hundreds of marketers who've transformed their approach to brand building
            </p>
            
            <div className="flex flex-wrap justify-center gap-4 mb-8">
              <a
                href={books[0]?.amazon_link}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white text-primary-600 hover:bg-neutral-100 font-medium py-3 px-8 rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl inline-flex items-center"
              >
                Amazon - Available Now
                <ExternalLink className="ml-2 h-4 w-4" />
              </a>
            </div>
            
            <p className="text-primary-100">
              Available in paperback and digital formats
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
