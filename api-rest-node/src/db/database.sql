CREATE DATABASE IF NOT EXISTS companydb;

USE companydb;

CREATE TABLE employee (
    id INT NOT NULL AUTO_INCREMENT,
    name VARCHAR(45) DEFAULT NULL,
    salary INT DEFAULT NULL,
    PRIMARY KEY (id)
);

-- Opcional: Insertar un registro de prueba
INSERT INTO employee VALUES 
(1, 'Juan Pérez', 2500),
(2, 'María Gómez', 3200);

SELECT * FROM employee;