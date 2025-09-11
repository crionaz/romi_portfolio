'use client'

import { motion } from 'framer-motion'
import { ArrowRight, BookOpen, Camera, Palette, ChefHat, PenTool } from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="section-padding gradient-bg">
        <div className="container-max">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="lg:pr-12"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="inline-flex items-center bg-primary-100 text-primary-700 px-4 py-2 rounded-full text-sm font-medium mb-6"
              >
                ✨ Welcome to my creative universe
              </motion.div>
              <h1 className="text-5xl lg:text-7xl font-bold text-neutral-900 mb-6 leading-tight">
                Hi, I'm{' '}
                <span className="gradient-text">Romi Chugh</span>
              </h1>
              <p className="text-xl lg:text-2xl text-neutral-600 mb-8 leading-relaxed">
                Romi Dhanraj Chugh is a designer by heart, a brand man by passion and a marketer by common sense. 
                An entrepreneur crazy enough to think he can change the world for better!
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/books" className="btn-primary inline-flex items-center group">
                  Explore My Work
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link href="/articles" className="btn-secondary inline-flex items-center">
                  Read Articles
                </Link>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <div className="relative w-full h-96 lg:h-[500px] rounded-2xl overflow-hidden shadow-2xl">
                <Image
                  src="/Romi1.png"
                  alt="Romi Dhanraj Chugh"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
              <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-xl shadow-lg">
                <p className="text-sm font-medium text-neutral-600">25+ Years</p>
                <p className="text-lg font-bold text-primary-600">Building Brands</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="section-padding">
        <div className="container-max">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-neutral-900 mb-6">
              About Me
            </h2>
            <div className="max-w-4xl mx-auto text-lg text-neutral-600 leading-relaxed space-y-6">
              <p>
                He has spent over 25 years navigating the intersection of marketing, branding, and leadership. 
                Through decades of building brands, leading teams, and serving clients across industries, he has 
                developed a philosophy of authentic leadership that emphasises service over self-interest, meaning 
                over metrics, and legacy over logos.
              </p>
              <p>
                He is a result oriented marketer, starter, senior management executive with a broad range of planning, 
                business creation and development skills, as well as strategic and conceptual expertise with demonstrated 
                ability as a problem solver and go-getter.
              </p>
              <p>
                His 25 years of building brands and leading teams have culminated in "The Marketer's Compass"—a philosophical 
                guide for marketers who refuse to sacrifice authenticity for algorithms. Written for professionals seeking 
                direction in a world of constant change, the book maps a journey toward purpose-driven leadership that creates 
                lasting impact beyond metrics and quarterly results.
              </p>
              <p>
                This represents the distillation of that journey—the failures that taught resilience, the successes that revealed 
                what truly matters, and the daily decisions that shape character. It's an invitation for other leaders to develop their 
                own compass and navigate toward their own version of true north.
              </p>
            </div>
          </motion.div>

          {/* Specialties */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {[
              'Return on Marketing Investment (ROMI)',
              'Marketing and Communications Specialist',
              'Building and nurturing brands',
              'Startups',
              'People and Partnerships',
              'Author & Thought Leadership'
            ].map((specialty, index) => (
              <div key={index} className="card p-6 text-center">
                <h3 className="font-semibold text-neutral-900 mb-2">{specialty}</h3>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Portfolio Sections Preview */}
      <section className="section-padding bg-neutral-100">
        <div className="container-max">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-neutral-900 mb-6">
              Explore My World
            </h2>
            <p className="text-lg text-neutral-600 max-w-2xl mx-auto">
              Discover my books, articles, photography, and personal passions
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-8">
            {[
              {
                title: 'Books',
                description: 'Published works including "The Marketer\'s Compass"',
                icon: BookOpen,
                href: '/books',
                color: 'bg-blue-100 text-blue-600'
              },
              {
                title: 'Articles',
                description: 'Thoughts on marketing, branding, and leadership',
                icon: ArrowRight,
                href: '/articles',
                color: 'bg-green-100 text-green-600'
              },
              {
                title: 'Podcasts',
                description: 'The Sunday Podcast: Startup insights and entrepreneurship',
                icon: PenTool,
                href: '/podcasts',
                color: 'bg-red-100 text-red-600'
              },
              {
                title: 'Photography',
                description: 'Capturing moments and perspectives',
                icon: Camera,
                href: '/photography',
                color: 'bg-purple-100 text-purple-600'
              },
              {
                title: 'My Stuffs',
                description: 'Personal passions: cooking, painting & more',
                icon: Palette,
                href: '/my-stuffs',
                color: 'bg-orange-100 text-orange-600'
              }
            ].map((section, index) => {
              const Icon = section.icon
              return (
                <motion.div
                  key={section.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Link href={section.href} className="card p-8 block hover:scale-105 transition-transform duration-300">
                    <div className={`w-12 h-12 rounded-lg ${section.color} flex items-center justify-center mb-4`}>
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="text-xl font-bold text-neutral-900 mb-2">{section.title}</h3>
                    <p className="text-neutral-600">{section.description}</p>
                  </Link>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>
    </div>
  )
}
