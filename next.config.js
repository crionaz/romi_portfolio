/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    appDir: true,
  },
  images: {
    domains: [
      'images.unsplash.com', 
      'via.placeholder.com', 
      'img.youtube.com',
      'i.ytimg.com',
      'youtube.com',
      'www.youtube.com',
      'media.licdn.com',
      'm.media-amazon.com'
    ],
  },
}

module.exports = nextConfig
