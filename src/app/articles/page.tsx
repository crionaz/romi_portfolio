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

  // Real articles data from LinkedIn posts
  const fallbackArticles: Article[] = [
    {
      id: 1,
      title: "The Day I Realized Marketing Had Lost Its Soul",
      excerpt: "It happened in a boardroom six years ago. We were celebrating hitting every KPI—engagement up 300%, conversion rates beating industry benchmarks, CAC down 40%. The CMO asked, 'But what did we actually build?' Silence. We'd optimized ourselves into irrelevance.",
      content: "After 25 years in marketing, I've watched our industry transform from storytellers to spreadsheet warriors. We've traded purpose for performance metrics. We've become so obsessed with reaching everyone that we connect with no one. The future belongs to marketers who understand that authenticity isn't a strategy—it's a requirement.",
      featured_image: "https://media.licdn.com/dms/image/v2/D5612AQHB_SSNttybDw/article-cover_image-shrink_720_1280/B56ZjF.dG9HkAQ-/0/1755668142957?e=2147483647&v=beta&t=6_st0Z86KBnqoi8OeKXb43ZjCDQRn8cfGzuvw_faVYY",
      published_date: "2025-08-20",
      external_link: "https://www.linkedin.com/pulse/day-i-realized-marketing-had-lost-its-soul-romi-chugh-lhmyc/?trackingId=NpXUIL9HVmPjLDIznXQeRw%3D%3D"
    },
    {
      id: 2,
      title: "The Metrics That Matter (And the Ones Destroying Your Brand)",
      excerpt: "On Sunday morning, a startup founder I met at a cafe told me, 'We're getting 10000 likes per post, but no one knows what we stand for.' Sound familiar? We're drowning in metrics that tell us everything except what we need to know.",
      content: "Your engagement rate doesn't measure trust. Your follower count doesn't equal influence. Your conversion rate doesn't capture loyalty. When you optimize for everyone, you inspire no one. Brands that matter don't just count things. They make things count.",
      featured_image: "https://media.licdn.com/dms/image/v2/D5612AQFSxtaWpjHgAQ/article-cover_image-shrink_720_1280/B56ZjhO6gDHAAI-/0/1756125440865?e=2147483647&v=beta&t=JvTIvgfmKSqqDkUZZrw_Nx-9RxC25I1ybhILxDcfmVo",
      published_date: "2025-08-26",
      external_link: "https://www.linkedin.com/pulse/metrics-matter-ones-destroying-your-brand-romi-chugh-e1u6c/?trackingId=T7ZnQwtgRvifjLDTqnRP8g%3D%3D"
    },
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
