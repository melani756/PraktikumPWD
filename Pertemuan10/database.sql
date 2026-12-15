CREATE DATABASE IF NOT EXISTS db_multilevel;
USE db_multilevel;

CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    level TINYINT NOT NULL
);

-- admin / admin123  dan  user / user123
INSERT INTO users (username, password, level) VALUES
('admin', '$2y$10$HBRnZlf.KAWGLy/nVqA8dem6vqLDHOa9q63rGR0y8v2KXVJOAC7y6', 0),
('user', '$2y$10$mUrBU8QuI4R4Z6qCf/nz8.pR2ombAoeFmZ6r.iS2o6EQDqP0gfIp2', 1);