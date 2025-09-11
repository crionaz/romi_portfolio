'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, X, BookOpen, Camera, Palette, PenTool, Sparkles, Mic } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const pathname = usePathname()

  const navigation = [
    { name: 'ROMI', href: '/', icon: Sparkles },
    { name: 'Books', href: '/books', icon: BookOpen },
    { name: 'Articles', href: '/articles', icon: PenTool },
    { name: 'Podcasts', href: '/podcasts', icon: Mic },
    { name: 'Photography', href: '/photography', icon: Camera },
    { name: 'My Stuffs', href: '/my-stuffs', icon: Palette },
  ]

  const isActive = (href: string) => {
    if (href === '/') return pathname === href
    return pathname.startsWith(href)
  }

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-xl shadow-lg border-b border-neutral-200/50'
          : 'bg-white/80 backdrop-blur-md'
      }`}
    >
      <div className="container-max">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Link href="/" className="relative group">
              <div className="flex items-center space-x-3">
                <div className="relative">
                  {/* Luxury RC Logo */}
                  <div className="relative w-14 h-14 bg-gradient-to-br from-neutral-900 via-neutral-800 to-neutral-700 rounded-2xl flex items-center justify-center shadow-2xl group-hover:shadow-3xl transition-all duration-500 border border-neutral-800/50">
                    {/* Inner glow effect */}
                    <div className="absolute inset-0 bg-gradient-to-br from-neutral-700/20 via-transparent to-neutral-900/40 rounded-2xl"></div>
                    
                    {/* RC Text with luxury styling */}
                    <span className="relative text-white font-black text-2xl tracking-tighter luxury-font luxury-shadow">
                      RC
                    </span>
                    
                    {/* Subtle highlight */}
                    <div className="absolute top-2 left-3 w-2 h-2 bg-gradient-to-br from-white/30 to-transparent rounded-full blur-sm"></div>
                  </div>
                  
                  {/* Floating accent dot */}
                  <div className="absolute -top-1 -right-1 w-4 h-4 bg-gradient-to-br from-amber-400 via-orange-500 to-red-500 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-500 shadow-lg"></div>
                  
                  {/* Subtle outer glow on hover */}
                  <div className="absolute inset-0 bg-gradient-to-br from-neutral-600/20 to-transparent rounded-2xl scale-110 opacity-0 group-hover:opacity-100 transition-all duration-500 blur-sm"></div>
                </div>
                <div className="hidden sm:block">
                  <h1 className="text-2xl font-bold bg-gradient-to-r from-neutral-900 via-neutral-700 to-neutral-600 bg-clip-text text-transparent">
                    Romi Chugh
                  </h1>
                  <p className="text-xs text-neutral-500 -mt-1">Designer • Entrepreneur • Author</p>
                </div>
              </div>
            </Link>
          </motion.div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-1">
            {navigation.map((item, index) => {
              const Icon = item.icon
              const active = isActive(item.href)
              
              return (
                <motion.div
                  key={item.name}
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                >
                  <Link
                    href={item.href}
                    className={`relative group flex items-center space-x-2 px-4 py-3 rounded-xl font-medium transition-all duration-300 ${
                      active
                        ? 'text-primary-600 bg-primary-50'
                        : 'text-neutral-600 hover:text-neutral-900 hover:bg-neutral-100'
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    <span>{item.name}</span>
                    
                    {/* Active indicator */}
                    {active && (
                      <motion.div
                        layoutId="activeTab"
                        className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-primary-600 rounded-full"
                        initial={false}
                        transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                      />
                    )}
                    
                    {/* Hover effect */}
                    <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-primary-600/10 to-primary-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </Link>
                </motion.div>
              )
            })}
          </div>

          {/* CTA Button */}
          <div className="hidden md:flex items-center space-x-4">
            <motion.a
              href="mailto:romichugh@gmail.com"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-gradient-to-r from-primary-600 to-primary-700 text-white px-6 py-3 rounded-xl font-medium shadow-lg hover:shadow-xl transition-all duration-300 hover:from-primary-700 hover:to-primary-700"
            >
              Let's Connect
            </motion.a>
          </div>

          {/* Mobile menu button */}
          <div className="lg:hidden">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setIsOpen(!isOpen)}
              className="p-3 rounded-xl text-neutral-600 hover:text-neutral-900 hover:bg-neutral-100 transition-colors duration-200"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </motion.button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="lg:hidden overflow-hidden"
            >
              <div className="py-6 space-y-2 border-t border-neutral-200/50">
                {navigation.map((item, index) => {
                  const Icon = item.icon
                  const active = isActive(item.href)
                  
                  return (
                    <motion.div
                      key={item.name}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: index * 0.1 }}
                    >
                      <Link
                        href={item.href}
                        className={`flex items-center space-x-3 px-4 py-3 rounded-xl font-medium transition-all duration-200 ${
                          active
                            ? 'bg-primary-50 text-primary-600'
                            : 'text-neutral-600 hover:text-neutral-900 hover:bg-neutral-100'
                        }`}
                        onClick={() => setIsOpen(false)}
                      >
                        <Icon className="h-5 w-5" />
                        <span>{item.name}</span>
                      </Link>
                    </motion.div>
                  )
                })}
                
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: navigation.length * 0.1 }}
                  className="pt-4 border-t border-neutral-200/50"
                >
                  <a
                    href="mailto:romichugh@gmail.com"
                    className="flex items-center justify-center bg-gradient-to-r from-primary-600 to-primary-700 text-white px-4 py-3 rounded-xl font-medium"
                    onClick={() => setIsOpen(false)}
                  >
                    Let's Connect
                  </a>
                </motion.div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.nav>
  )
}

export default Navigation
