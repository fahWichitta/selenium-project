# 🤖 Selenium Automation Testing - JavaScript

โปรเจกต์ทดสอบอัตโนมัติด้วย **Selenium WebDriver** + **Mocha** + **Chai**
เว็บเป้าหมาย: [the-internet.herokuapp.com](https://the-internet.herokuapp.com)

---

## 📁 โครงสร้างโปรเจกต์

```
selenium-project/
├── package.json
├── README.md
├── utils/
│   └── driver.js          # ตั้งค่า WebDriver
├── pages/                 # Page Object Models
│   ├── LoginPage.js
│   ├── FormPage.js
│   └── SearchPage.js
└── tests/                 # Test Cases
    ├── login.test.js      # 5 test cases
    ├── form.test.js       # 6 test cases
    └── search.test.js     # 6 test cases
```

---

## ⚙️ การติดตั้ง

```bash
# ติดตั้ง dependencies
npm install

# ติดตั้ง chromedriver
npm install chromedriver --save-dev
```

---

## ▶️ การรัน Test

```bash
npm test                  # รันทั้งหมด
npm run test:login        # เฉพาะ Login
npm run test:form         # เฉพาะ Form
npm run test:search       # เฉพาะ Search
```

---

## 🔧 Headless Mode

แก้ใน test file:
```javascript
driver = await createDriver(true);   // ไม่เปิด browser UI
driver = await createDriver(false);  // เปิด browser ให้เห็น
```
