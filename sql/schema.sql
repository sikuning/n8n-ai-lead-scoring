CREATE TABLE lead_scores (
  id SERIAL PRIMARY KEY,
  email TEXT,
  score INT,
  route TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);
