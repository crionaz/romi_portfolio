-- Create database schema for Romi's portfolio

-- Create books table
CREATE TABLE IF NOT EXISTS books (
  id SERIAL PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  cover_image VARCHAR(500),
  amazon_link VARCHAR(500),
  publication_date DATE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create articles table
CREATE TABLE IF NOT EXISTS articles (
  id SERIAL PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  excerpt TEXT,
  content TEXT,
  featured_image VARCHAR(500),
  published_date DATE,
  external_link VARCHAR(500),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create photography table
CREATE TABLE IF NOT EXISTS photography (
  id SERIAL PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  image_url VARCHAR(500) NOT NULL,
  category VARCHAR(100),
  taken_date DATE,
  location VARCHAR(255),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create my_stuffs table (for personal items like cooking, painting)
CREATE TABLE IF NOT EXISTS my_stuffs (
  id SERIAL PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  category VARCHAR(100) NOT NULL, -- 'cooking', 'painting', etc.
  image_url VARCHAR(500),
  content TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insert sample data for books
INSERT INTO books (title, description, cover_image, amazon_link, publication_date) VALUES
('The Marketer''s Compass', 'A philosophical guide for marketers who refuse to sacrifice authenticity for algorithms. Written for professionals seeking direction in a world of constant change, the book maps a journey toward purpose-driven leadership that creates lasting impact beyond metrics and quarterly results.', 'https://via.placeholder.com/300x400/0ea5e9/ffffff?text=The+Marketer''s+Compass', 'https://amazon.com/marketers-compass', '2024-01-15')
ON CONFLICT DO NOTHING;

-- Insert sample data for articles
INSERT INTO articles (title, excerpt, content, featured_image, published_date, external_link) VALUES
('Building Authentic Brands in the Digital Age', 'How to maintain brand authenticity while navigating the complex digital landscape.', 'Lorem ipsum content for the article...', 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800', '2024-02-01', 'https://example.com/article1'),
('The Future of Marketing: Beyond Algorithms', 'Exploring human-centered marketing approaches that go beyond data-driven strategies.', 'Lorem ipsum content for the article...', 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800', '2024-01-20', 'https://example.com/article2')
ON CONFLICT DO NOTHING;

-- Insert sample data for photography
INSERT INTO photography (title, description, image_url, category, taken_date, location) VALUES
('Urban Landscapes', 'Capturing the essence of modern cityscapes', 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=800', 'Urban', '2023-12-01', 'New York City'),
('Nature''s Palette', 'The vibrant colors of autumn in the mountains', 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800', 'Nature', '2023-10-15', 'Rocky Mountains')
ON CONFLICT DO NOTHING;

-- Insert sample data for my_stuffs
INSERT INTO my_stuffs (title, description, category, image_url, content) VALUES
('Homemade Pasta Workshop', 'Creating fresh pasta from scratch - a journey of patience and precision', 'cooking', 'https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=800', 'The art of making pasta begins with understanding the relationship between flour and eggs...'),
('Abstract Expressionism Study', 'Exploring emotions through bold strokes and vibrant colors', 'painting', 'https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=800', 'This painting represents the intersection of passion and purpose...')
ON CONFLICT DO NOTHING;
