CREATE DATABASE IF NOT EXISTS school_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE school_db;


CREATE TABLE UF NOT EXISTS schools (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    adress VARCHAR(500) NOT NULL,
    latitude DOUBLE NOT NULL,
    longitude DOUBLE NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    udated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP);




-- SAMPLE DATA
INSERT INTO schools (name, address, latitude, longitude) VALUES
('Green Valley High School', '12 Park Street, City A', 28.6139, 77.2090),
('Riverdale Public School', '221B Baker Street, City B', 19.0760, 72.8777),
('Sunrise International', 'MG Road, City C', 13.0827, 80.2707);