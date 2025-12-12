-- MySQL Schema (ofs_esports.sql) - Run this to create DB
CREATE DATABASE ofs_esports;

USE ofs_esports;

CREATE TABLE events (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255),
    game VARCHAR(100),
    date DATE,
    location VARCHAR(255),
    prize_pool VARCHAR(50),
    teams INT,
    status VARCHAR(50),
    image VARCHAR(255)
);

-- Insert sample events (from your array)
INSERT INTO events (title, game, date, location, prize_pool, teams, status, image) VALUES
('OFS Championship 2025', 'Valorant', '2025-01-15', 'Los Angeles, CA', '$500,000', 32, 'upcoming', 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=800&h=400&fit=crop'),
('Winter Clash', 'CS2', '2025-01-28', 'Berlin, Germany', '$250,000', 16, 'upcoming', 'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=800&h=400&fit=crop'),
('League Masters', 'League of Legends', '2025-02-10', 'Seoul, Korea', '$1,000,000', 24, 'upcoming', 'https://images.unsplash.com/photo-1538481199705-c710c4e965fc?w=800&h=400&fit=crop');

CREATE TABLE teams (
    id INT AUTO_INCREMENT PRIMARY KEY,
    team_name VARCHAR(255) NOT NULL,
    captain_email VARCHAR(255) NOT NULL,
    members TEXT NOT NULL,
    game VARCHAR(100) NOT NULL,
    event_id INT NOT NULL,
    registered_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (event_id) REFERENCES events(id)
);

CREATE TABLE guests (
    id INT AUTO_INCREMENT PRIMARY KEY, -- This is the pass number
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL,
    event_id INT NOT NULL,
    registered_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (event_id) REFERENCES events(id)
);