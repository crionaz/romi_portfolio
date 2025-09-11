import { Heart, Mail, Linkedin, Twitter } from 'lucide-react'

const Footer = () => {
  return (
    <footer className="bg-neutral-900 text-neutral-300">
      <div className="container-max section-padding">
        <div className="grid md:grid-cols-3 gap-8">
          {/* About Section */}
          <div>
            <h3 className="text-xl font-bold text-white mb-4">Romi Dhanraj Chugh</h3>
            <p className="text-neutral-400 mb-4">
              Designer by heart, brand man by passion, and marketer by common sense. 
              Building authentic brands and leading purpose-driven marketing for 25+ years.
            </p>
            <div className="flex space-x-4">
              <a href="mailto:romichugh@gmail.com" className="text-neutral-400 hover:text-primary-400 transition-colors">
                <Mail className="h-5 w-5" />
              </a>
              <a href="https://linkedin.com/in/romichugh" className="text-neutral-400 hover:text-primary-400 transition-colors">
                <Linkedin className="h-5 w-5" />
              </a>
              <a href="https://twitter.com/romichugh" className="text-neutral-400 hover:text-primary-400 transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-bold text-white mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><a href="/books" className="text-neutral-400 hover:text-white transition-colors">Books</a></li>
              <li><a href="/articles" className="text-neutral-400 hover:text-white transition-colors">Articles</a></li>
              <li><a href="/podcasts" className="text-neutral-400 hover:text-white transition-colors">Podcasts</a></li>
              <li><a href="/photography" className="text-neutral-400 hover:text-white transition-colors">Photography</a></li>
              <li><a href="/my-stuffs" className="text-neutral-400 hover:text-white transition-colors">My Stuffs</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-xl font-bold text-white mb-4">Get In Touch</h3>
            <p className="text-neutral-400 mb-4">
              Let's discuss marketing strategies, brand building, or just have a conversation about changing the world.
            </p>
            <a href="mailto:romichugh@gmail.com" className="btn-primary inline-block">
              Contact Me
            </a>
          </div>
        </div>

        <div className="border-t border-neutral-800 mt-12 pt-8 text-center">
          <p className="text-neutral-400 flex items-center justify-center">
            Made with <Heart className="h-4 w-4 text-red-500 mx-2" /> by Romi Chugh
          </p>
          <p className="text-neutral-500 text-sm mt-2">
            © {new Date().getFullYear()} Romi Chugh. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
