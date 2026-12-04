DROP DATABASE IF EXISTS smart_parking;

CREATE DATABASE smart_parking;

USE smart_parking;

CREATE TABLE owners (
    owner_id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100),
    phone VARCHAR(20)
);

CREATE TABLE vehicles (
    vehicle_id INT PRIMARY KEY AUTO_INCREMENT,
    owner_id INT,
    vehicle_number VARCHAR(50),
    vehicle_type VARCHAR(50),
    FOREIGN KEY (owner_id)
    REFERENCES owners(owner_id)
);

CREATE TABLE parking (
    parking_id INT PRIMARY KEY AUTO_INCREMENT,
    vehicle_id INT,
    slot_number VARCHAR(20) UNIQUE,
    FOREIGN KEY (vehicle_id)
    REFERENCES vehicles(vehicle_id)
);