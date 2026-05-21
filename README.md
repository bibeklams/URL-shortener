URL Shortener API

A backend URL Shortener API built with Node.js, Express, MongoDB, and Mongoose.

This project allows users to:

shorten long URLs
redirect using short URLs
track click counts
validate URLs
store URLs in MongoDB
🚀 Features
Create Short URL
Redirect to Original URL
Click Counter
Unique Short Code Generation
URL Validation
MongoDB Storage
MVC Architecture
Error Handling Middleware
REST API Structure
🛠️ Tech Stack
Node.js
Express.js
MongoDB
Mongoose
nanoid
valid-url
dotenv
📁 Folder Structure
project/
│
├── config/
│ └── db.js
│
├── controllers/
│ └── urlController.js
│
├── middleware/
│ └── errorMiddleware.js
│
├── models/
│ └── Url.js
│
├── routes/
│ └── urlRoute.js
│
├── .env
├── .gitignore
├── app.js
├── server.js
├── package.json
└── README.md
