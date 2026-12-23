-- init.sql

USE db_it12;

CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  email VARCHAR(255) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  name VARCHAR(255) NOT NULL,
  type VARCHAR(50) NOT NULL
);

-- (แถม) เพิ่มข้อมูล Admin เริ่มต้นให้เลย 1 คน (Password คือ '123456')
-- คุณสามารถลบบรรทัดล่างนี้ทิ้งได้ถ้าไม่ต้องการ
INSERT INTO users (email, password, name, type) 
VALUES ('admin@example.com', '$2a$10$MhW7/..MhW7/..examplehash..', 'Super Admin', 'admin');