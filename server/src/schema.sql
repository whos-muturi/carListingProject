CREATE TABLE IF NOT EXISTS listings (
  id SERIAL PRIMARY KEY,
  title VARCHAR(120) NOT NULL,
  make VARCHAR(60) NOT NULL,
  model VARCHAR(60) NOT NULL,
  year INT NOT NULL CHECK (year >= 1900),
  purpose VARCHAR(10) NOT NULL CHECK (purpose IN ('sell', 'lease', 'hire')),
  price NUMERIC(12,2) NOT NULL CHECK (price >= 0),
  currency VARCHAR(8) NOT NULL DEFAULT 'USD',
  mileage INT CHECK (mileage >= 0),
  location VARCHAR(120) NOT NULL,
  image_url TEXT,
  description TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_listings_purpose ON listings(purpose);
CREATE INDEX IF NOT EXISTS idx_listings_created_at ON listings(created_at DESC);
