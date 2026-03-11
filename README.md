# 🎬 Movie Booking Platform

![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express.js](https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-4EA94B?style=for-the-badge&logo=mongodb&logoColor=white)
![EJS](https://img.shields.io/badge/EJS-B4CA65?style=for-the-badge&logo=ejs&logoColor=black)
![Bootstrap](https://img.shields.io/badge/Bootstrap-563D7C?style=for-the-badge&logo=bootstrap&logoColor=white)

A comprehensive and dynamic Movie Booking Web Application built using Node.js, Express, MongoDB, and EJS. The platform allows users to browse movies, view showtimes, and book tickets, while administrators can manage movies, screens, theaters, and more.

---

## ✨ Features

### 👤 User Features
- **Authentication**: Secure registration and login using encrypted passwords (bcrypt).
- **Movie Browsing**: View all available movies, their details, posters, and trailers.
- **Showtimes & Theaters**: Find playing times for different movies across various theaters and screens.
- **Ticket Booking**: Seamlessly book tickets for preferred shows.
- **User Dashboard**: Manage profiles, view booking history, and interact with flash messages.

### 🛡️ Admin Features
- **Admin Dashboard**: Centralized control panel for platform management.
- **Movie Management**: Add, update, and delete movies (including poster image uploads via Multer).
- **Theater & Screen Management**: Create and configure theaters and their respective screens.
- **Show Scheduling**: Allocate movies to specific screens at designated times.
- **User & Booking Management**: Oversee platform users and view all ticket bookings dynamically.

---

## 🛠️ Technology Stack

- **Backend**: Node.js, Express.js
- **Database**: MongoDB (Mongoose ODM)
- **Frontend**: HTML, CSS, EJS (Embedded JavaScript templates), modern framework integrations
- **Authentication & Security**: express-session, bcrypt
- **File Uploads**: Multer
- **Environment Management**: dotenv

---

## 🚀 Getting Started

Follow these steps to set up the project locally on your machine.

### Prerequisites

- [Node.js](https://nodejs.org/) installed
- [MongoDB](https://www.mongodb.com/try/download/community) installed and running locally, or a MongoDB Atlas URI string

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd MovieP
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure Environment Variables**
   Create a `.env` file in the root directory and add the following keys. Adjust values relative to your local setup:
   ```env
   PORT=3000
   MONGO_URI=mongodb://localhost:27017/movieDB
   SESSION_SECRET=movieSecret
   ```
   
4. **Start the application**
   ```bash
   npm start
   ```
   *The application defaults to nodemon for development auto-restarting.*

5. **Access the application**
   Open your browser and navigate to:
   **`http://localhost:3000`**

---

## 📂 Project Structure

```text
MovieP/
├── assets/          # Static assets (CSS, JavaScript, dynamically uploaded images)
├── config/          # Database connection configuration (db.js)
├── controllers/     # Route controllers modularizing application business logic
├── middleware/      # Custom validation middlewares (auth, admin scope, user context)
├── models/          # Mongoose database schemas (Movie, Screen, Show, Theater, Ticket, User)
├── multer/          # Image and multifile upload configuration instances
├── routes/          # Express routing split (Auth logic, Movie logic, Admin scope)
├── views/           # EJS template engine static rendering pages
├── index.js         # Core application entry point and server setup
├── package.json     # Project dependencies, metadata, and lifecycle scripts
└── .gitignore       # Untracked files repository ignorances
```

---

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!
Feel free to open an issue or check out the repository if you want to contribute.

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📜 License

This project is licensed under the **ISC License**.

---
*Developed with ❤️ by Divya Solanki.*
