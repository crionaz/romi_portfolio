# Romi Chugh Portfolio

A modern, clean portfolio website for Romi Chugh - Designer, Entrepreneur & Author of "The Marketer's Compass".

## Features

- **Modern Design**: Clean, professional interface built with Next.js and Tailwind CSS
- **Responsive**: Works perfectly on all devices
- **PostgreSQL Database**: Stores books, articles, photography, and personal content
- **Animated UI**: Smooth animations using Framer Motion
- **SEO Optimized**: Meta tags and structured data for better search visibility

## Tech Stack

- **Framework**: Next.js 14 with App Router
- **Styling**: Tailwind CSS
- **Database**: PostgreSQL
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Language**: TypeScript

## Sections

1. **ROMI (Home)**: Main landing page with hero section and overview
2. **Books**: Showcase of published works including "The Marketer's Compass"
3. **Articles**: Collection of thoughts on marketing, branding, and leadership
4. **Photography**: Portfolio of captured moments and artistic work
5. **My Stuffs**: Personal passions including cooking, painting, and hobbies

## Getting Started

### Prerequisites

- Node.js 18+ 
- PostgreSQL database
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd romi_portfolio
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up PostgreSQL database**
   - Create a PostgreSQL database
   - Update the connection string in `.env.local`

4. **Environment Setup**
   ```bash
   cp .env.local.example .env.local
   ```
   
   Update `.env.local` with your database credentials:
   ```
   DATABASE_URL=postgresql://username:password@localhost:5432/romi_portfolio
   ```

5. **Initialize Database**
   ```bash
   # Connect to your PostgreSQL database and run:
   psql -d romi_portfolio -f database/schema.sql
   ```

6. **Run the development server**
   ```bash
   npm run dev
   ```

7. **Open your browser**
   Visit [http://localhost:3000](http://localhost:3000)

### Build for Production

```bash
npm run build
npm start
```

## Database Schema

The application uses four main tables:

- **books**: Published works and literature
- **articles**: Blog posts and thought leadership content  
- **photography**: Photo portfolio with metadata
- **my_stuffs**: Personal hobbies and interests

## Customization

### Adding Content

1. **Books**: Add new entries to the `books` table
2. **Articles**: Add new entries to the `articles` table  
3. **Photography**: Add new entries to the `photography` table
4. **Personal Stuff**: Add new entries to the `my_stuffs` table

### Styling

- Colors can be customized in `tailwind.config.js`
- Custom styles are in `src/app/globals.css`
- Component styles use Tailwind utility classes

### Images

- Update the hero image in `src/app/page.tsx`
- Replace placeholder images with actual content
- Optimize images for web performance

## Deployment

### Vercel (Recommended)

1. Push code to GitHub/GitLab
2. Connect repository to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy automatically

### Docker

```bash
# Build the image
docker build -t romi-portfolio .

# Run the container
docker run -p 3000:3000 romi-portfolio
```

## Performance

- Images are optimized using Next.js Image component
- CSS is purged and minimized in production
- Database queries are optimized for performance
- Static generation where possible

## SEO

- Meta tags configured in layout
- Open Graph tags for social sharing
- Structured data for rich snippets
- Sitemap generation

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

This project is private and proprietary to Romi Chugh.

## Contact

For questions or support, contact Romi Chugh at [romichugh@gmail.com](mailto:romichugh@gmail.com).

---

*Built with ❤️ for authentic marketing and brand building.*
