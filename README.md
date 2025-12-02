TODO API (Node.js + Express)

A simple and lightweight REST API for managing TODO tasks using Node.js and Express.

🚀 Features

CRUD operations (Create, Read, Update, Delete)

Simple and clean project structure

JSON-based API

Easy to deploy and extend

📦 Installation & Setup

Clone the project

Install dependencies: npm install

Start the server:

Development: npm run dev

Production: npm start

🔌 API Endpoints
Todos

GET /api/todos — Get all todos

GET /api/todos/:id — Get single todo

POST /api/todos — Create a new todo

PUT /api/todos/:id — Update todo

DELETE /api/todos/:id — Delete todo

🗂 Recommended .gitignore Entries

node_modules/

.env

logs/ (optional)

📁 Project Structure (for reference)
todo-api/
│── src/
│   ├── routes/
│   ├── controllers/
│   ├── models/
│   └── server.js
│── package.json
│── .gitignore
│── README.md

🌍 Deployment (Render)

Push code to GitHub

Open Render.com → New Web Service

Set:

Build Command: npm install

Start Command: npm start

Deploy and get live API URL

📄 License

MIT License
