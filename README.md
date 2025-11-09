# 🌐 EZ Frontend Homepage

A **single-page responsive web application** built using **React.js (Vite)** for the **EZ Labs Frontend Assignment**.  
This project recreates the homepage design from the provided Figma file and integrates a functional **Contact Form** connected to the official API endpoint.

---

## 🎯 Objective

To implement the **EZ Frontend Homepage** based on the Figma design with:
- Fully responsive layout across **mobile, tablet, mini desktop, and desktop** devices.
- A working **contact form** integrated with the provided API endpoint.
- Proper **frontend validation** and meaningful UI/UX interactions.
- Clean, modular, and readable code using React functional components.

---

## 🧠 Tech Stack

- ⚛️ **React.js (Vite)**
- 🎨 **Plain CSS** for styling and responsiveness
- 🔗 **Axios** for API communication
- 💬 **Figma Design Reference:**  
  [EZ Labs Assignment UI Design](https://www.figma.com/design/1EUuNvrVUVWuYkTG0OmpMj/EZ-Labs-Assignment?node-id=0-1&t=WoUIFHGYARdd1lg0-1)

---

## 📱 Responsiveness

The application is optimized for all screen sizes:
- **Mobile (≤480px)**
- **Tablet (768px)**
- **Mini Desktop (1024px)**
- **Full Desktop (1366px and above)**

It ensures:
- No horizontal scrollbars  
- Adaptive grid layouts  
- Scalable typography using `clamp()`  
- Adjusted image and card sizes  

---

## 💌 Contact Form Integration

### **API Endpoint:**
POST https://vernanbackend.ezlab.in/api/contact-us/


### **Request Body:**

{
  "name": "Test User",
  "email": "testuser@gmail.com",
  "phone": "9876543210",
  "message": "This is a message"
}
Expected Response (200):
{
  "id": 49,
  "name": "Test user",
  "email": "testuser@gmail.com",
  "phone": "908765498",
  "message": "This is a message",
  "created_at": "2025-10-10T05:27:59.371578Z",
  "updated_at": "2025-10-10T05:27:59.371598Z"
}

---

## 🧩ezfrontend-homepage/
│
├── src/
│   ├── components/
│   │   ├── About.jsx
│   │   ├── AboutTeam.jsx
│   │   ├── ContactForm.jsx
│   │   ├── Footer.jsx
│   │   ├── Hero.jsx
│   │   ├── Navbar.jsx
│   │   ├── Portfolio.jsx
│   │   └── Services.jsx
│   │
│   ├── styles/
│   │   ├── About.css
│   │   ├── AboutTeam.css
│   │   ├── ContactForm.css
│   │   ├── Footer.css
│   │   ├── Hero.css
│   │   ├── Navbar.css
│   │   ├── Portfolio.css
│   │   └── Services.css
│   │
│   ├── App.css
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
│
├── public/
│   ├── Screenshots/
│
├── index.html
├── package.json
└── README.md

---


## Features
- Validation for empty fields
- Email format validation
- Success message on API 200 response (“Form Submitted Successfully!”)
- Error handling for invalid or failed requests
- Optional loading indicator and form reset after success

---

## 🖼️ Project Screenshots

### 💻 Desktop View
![Desktop View](public/Screenshots/HomePage.png)

### 📱 Portfolio View
![Mobile View](public/Screenshots/Portfolio.png)

### 📬 Contact Form Section
![Contact Form](public/Screenshots/ContactForm.png)

---

## ✨ Credits

Designed by: EZ Labs (Figma Reference)

Developed by: Chanchal Rathi

---

## 📬 Contact

If you’d like to connect or collaborate:

📧 Email: chanchalrathi650@gmail.com

💻 GitHub: https://github.com/Chanchalrathi07/EZ-Frontend