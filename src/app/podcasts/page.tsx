'use client'

import { motion } from 'framer-motion'
import { ExternalLink, Play, Calendar, Clock } from 'lucide-react'
import { useState } from 'react'
import Image from 'next/image'

interface Podcast {
  id: number
  title: string
  description: string
  thumbnail_url: string
  youtube_url: string
  duration: string
  published_date: string
  platform: string
}

export default function PodcastsPage() {
  // Real podcast data with YouTube thumbnails
  const fallbackPodcasts: Podcast[] = [
    {
      id: 1,
      title: "[Part 1] READY TO START UP? HERE'S WHAT NO ONE TELLS YOU | The Sunday Podcast with Romi",
      description: "Thinking of starting up? Quitting your job? Hold on — there's more to being a founder than just a good idea and ambition. In this episode of The Sunday Podcast, I sit down with Romi Chugh — entrepreneur, co-founder of SpareIt, and someone I've known since the early freelancing days — to break down the hard truths most people never talk about. We dive into: ✔️ What really separates those who stay in the founder game from those who quit ✔️ Why technical skills aren't enough — and how sales changes everything ✔️ The biggest mistakes aspiring founders make when deciding to quit ✔️ How to know if you're actually ready to start ✔️ Why some \"failures\" might be the best thing for your growth. Before you take the leap, tune in to hear the honest, behind-the-scenes perspective on what it really takes to build something — beyond the LinkedIn posts and success stories.",
      thumbnail_url: "https://img.youtube.com/vi/zBspEiwyikY/maxresdefault.jpg",
      youtube_url: "https://www.youtube.com/watch?v=zBspEiwyikY&list=PLpvpznviFFFLciFYoDCU49hYBwfOjQsI8&index=3",
      duration: "37:17",
      published_date: "2025-06-23",
      platform: "YouTube"
    },
    {
      id: 2,
      title: "[Part 2] WILL AI KILL STARTUPS? | WHY YOU'LL NEVER FEEL READY TO LEAP | The Sunday Podcast with Romi",
      description: "AI is rewriting the rules. It's fast, powerful… and terrifying. But here's the question no one's asking — can you even start up in the age of AI? What happens to founders, to small teams, to that \"leap of faith\" everyone talks about, when technology moves faster than you can? In this episode of The Sunday Podcast, I sit down with Romi Chugh to talk about: ⚡ How AI is changing the startup game — forever ⚡ Why most people wait for the \"perfect time\" to start — and never leap ⚡ The brutal reality of uninformed optimism ⚡ And why, ready or not, you still have to jump. Because AI might change everything, but the risk is still yours to take.",
      thumbnail_url: "https://img.youtube.com/vi/0233cProYQI/maxresdefault.jpg",
      youtube_url: "https://www.youtube.com/watch?v=0233cProYQI&list=PLpvpznviFFFLciFYoDCU49hYBwfOjQsI8&index=2",
      duration: "40:47",
      published_date: "2025-06-26",
      platform: "YouTube"
    }
  ]

  const [podcasts, setPodcasts] = useState<Podcast[]>(fallbackPodcasts)
  const [loading, setLoading] = useState(false)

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
            <span className="gradient-text">Podcasts</span> & Conversations
          </h1>
          <p className="text-xl text-neutral-600 max-w-3xl mx-auto">
            Deep conversations about marketing leadership, authentic branding, and the future of 
            business in an increasingly connected world. Insights from 25+ years of experience.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {podcasts.map((podcast, index) => (
            <motion.div
              key={podcast.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className="card overflow-hidden group"
            >
              <div className="relative h-64 w-full overflow-hidden bg-neutral-900">
                {/* YouTube thumbnail */}
                <Image
                  src={podcast.thumbnail_url}
                  alt={podcast.title}
                  fill
                  className="object-cover"
                />
                
                {/* Overlay with play button */}
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center group-hover:bg-black/50 transition-all duration-300">
                  <div className="bg-red-600 hover:bg-red-700 rounded-full p-4 group-hover:scale-110 transition-transform duration-300 shadow-2xl">
                    <Play className="h-8 w-8 text-white fill-white" />
                  </div>
                </div>
                
                {/* Overlay badges */}
                <div className="absolute top-4 left-4 bg-black/70 text-white px-3 py-1 rounded-full text-sm font-medium flex items-center">
                  <Play className="h-3 w-3 mr-1" />
                  {podcast.platform}
                </div>
                <div className="absolute bottom-4 right-4 bg-black/70 text-white px-3 py-1 rounded-full text-sm font-medium flex items-center">
                  <Clock className="h-3 w-3 mr-1" />
                  {podcast.duration}
                </div>
              </div>
              
              <div className="p-6">
                <div className="flex items-center text-sm text-neutral-500 mb-3">
                  <Calendar className="h-4 w-4 mr-2" />
                  {new Date(podcast.published_date).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  })}
                </div>
                <h3 className="text-xl font-bold text-neutral-900 mb-3 group-hover:text-primary-600 transition-colors">
                  {podcast.title}
                </h3>
                <p className="text-neutral-600 mb-6 line-clamp-4">
                  {podcast.description}
                </p>
                <a
                  href={podcast.youtube_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary w-full text-center inline-flex items-center justify-center"
                >
                  <Play className="mr-2 h-4 w-4" />
                  Watch on YouTube
                  <ExternalLink className="ml-2 h-4 w-4" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-20 card p-8 lg:p-12 text-center"
        >
          <h2 className="text-3xl font-bold text-neutral-900 mb-6">
            Want to Have a Conversation?
          </h2>
          <p className="text-lg text-neutral-600 mb-8 max-w-2xl mx-auto">
            I'm always excited to discuss marketing philosophy, brand building, and the future of authentic business. 
            Let's connect and explore how we can create meaningful impact together.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="mailto:romichugh@gmail.com"
              className="btn-primary inline-flex items-center"
            >
              Let's Connect
            </a>
            <a
              href="https://linkedin.com/in/romichugh"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary inline-flex items-center"
            >
              Follow on LinkedIn
              <ExternalLink className="ml-2 h-4 w-4" />
            </a>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
