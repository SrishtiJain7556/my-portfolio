-- ===== SRISHTI'S PORTFOLIO DATABASE =====
-- Run this file in MySQL to set up your database

-- Step 1: Create the database
CREATE DATABASE IF NOT EXISTS portfolio_db;
USE portfolio_db;

-- Step 2: Create projects table
CREATE TABLE IF NOT EXISTS projects (
  id          INT AUTO_INCREMENT PRIMARY KEY,
  name        VARCHAR(100)  NOT NULL,
  description TEXT          NOT NULL,
  tech_stack  VARCHAR(255)  NOT NULL,
  github_link VARCHAR(255)  DEFAULT NULL,
  image_url   VARCHAR(255)  DEFAULT NULL,
  created_at  TIMESTAMP     DEFAULT CURRENT_TIMESTAMP
);

-- Step 3: Add sample projects (optional - delete if not needed)
INSERT INTO projects (name, description, tech_stack, github_link) VALUES
(
  'Portfolio Website',
  'My personal portfolio built with HTML, CSS, JS and Node.js backend with MySQL database.',
  'HTML, CSS, JavaScript, Node.js, Express, MySQL',
  'https://github.com/srishti'
),
(
  'Cloud ML Project',
  'A machine learning model deployed on Google Cloud Platform for real-time predictions.',
  'Python, Flask, Google Cloud, TensorFlow',
  'https://github.com/srishti'
),
(
  'Data Dashboard',
  'Interactive data visualization dashboard using Chart.js and REST APIs.',
  'JavaScript, Chart.js, Node.js, MySQL',
  'https://github.com/srishti'
);

-- ===== DONE! =====
-- Your database is ready to use 🚀