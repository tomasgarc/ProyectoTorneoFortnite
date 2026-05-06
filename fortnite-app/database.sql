-- Script para recrear la base de datos del Torneo Fortnite
CREATE DATABASE IF NOT EXISTS fortnite_tournament;
USE fortnite_tournament;

-- Borrar tablas si existen (en orden inverso por las claves foráneas)
DROP TABLE IF EXISTS players;
DROP TABLE IF EXISTS teams;

-- Crear tabla de equipos
CREATE TABLE teams (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(255) NOT NULL,
    logo_url VARCHAR(255)
);

-- Crear tabla de jugadores
CREATE TABLE players (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nickname VARCHAR(255) NOT NULL,
    puntos INT DEFAULT 0,
    equipo_id INT,
    FOREIGN KEY (equipo_id) REFERENCES teams(id) ON DELETE CASCADE
);

-- Insertar datos de ejemplo para que la aplicación no esté vacía
INSERT INTO teams (nombre, logo_url) VALUES 
('Team Liquid', 'https://logos-world.net/wp-content/uploads/2021/02/Team-Liquid-Logo.png'),
('FaZe Clan', 'https://logos-world.net/wp-content/uploads/2020/12/FaZe-Clan-Logo.png'),
('G2 Esports', 'https://logos-world.net/wp-content/uploads/2021/02/G2-Esports-Logo.png');

INSERT INTO players (nickname, puntos, equipo_id) VALUES 
('Liquid_Vivid', 1500, 1),
('Liquid_72hrs', 1450, 1),
('FaZe_Sway', 2100, 2),
('FaZe_Mongraal', 2300, 2),
('G2_Jahq', 1800, 3);
