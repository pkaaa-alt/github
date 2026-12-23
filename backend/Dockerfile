FROM node:20

# ตั้ง working directory
WORKDIR /app

# คัดลอก package.json มาก่อน
COPY package*.json ./

# ติดตั้ง dependencies
RUN npm install

# คัดลอกโค้ดที่เหลือ
COPY . .

# เปิดพอร์ต (ตัวอย่าง backend)
EXPOSE 3000

# รันเซิร์ฟเวอร์
CMD ["npm", "start"]
