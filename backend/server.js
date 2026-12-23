const express = require('express')
const cors = require('cors')

const app = express()

app.use(cors())
app.use(express.json()) // ⭐ สำคัญมาก

// mock database
const users = []

// สมัครสมาชิก
app.post('/register', (req, res) => {
  const { email, password } = req.body

  if (!email || !password) {
    return res.status(400).json({ message: 'กรอกข้อมูลไม่ครบ' })
  }

  const exists = users.find(u => u.email === email)
  if (exists) {
    return res.status(400).json({ message: 'อีเมลนี้ถูกใช้แล้ว' })
  }

  users.push({ email, password })
  res.json({ message: 'สมัครสมาชิกสำเร็จ' })
})

// ล็อกอิน
app.post('/login', (req, res) => {
  const { email, password } = req.body

  const user = users.find(
    u => u.email === email && u.password === password
  )

  if (!user) {
    return res.status(401).json({ message: 'อีเมลหรือรหัสผ่านผิด' })
  }

  res.json({ message: 'เข้าสู่ระบบสำเร็จ' })
})

app.listen(3000, () => {
  console.log('Backend running on port 3000')
})
