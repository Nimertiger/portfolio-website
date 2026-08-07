CREATE DATABASE profrate;
USE profrate;

CREATE TABLE users (
    user_id INT PRIMARY KEY AUTO_INCREMENT,
    username VARCHAR(50),
    email VARCHAR(100),
    password VARCHAR(100)
);

CREATE TABLE professors (
    prof_id INT PRIMARY KEY AUTO_INCREMENT,
    prof_name VARCHAR(100),
    department VARCHAR(100),
    university VARCHAR(100)
);
