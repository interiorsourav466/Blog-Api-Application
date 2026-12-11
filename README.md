# 📝 Blog API Application

A RESTful backend API for a blogging platform built using Node.js, Express.js, and MongoDB. The application provides user authentication, blog management, commenting, likes, and role-based authorization.

## 🚀 Features

- User registration and login
- JWT-based authentication
- Password hashing using bcrypt
- Create, read, update, and delete blog posts
- Like and unlike blog posts
- Comment management
- Role-based access control (Admin and User)
- Protected API endpoints
- Centralized error handling
- Modular and scalable architecture

## 🛠️ Tech Stack

- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** MongoDB
- **ODM:** Mongoose
- **Authentication:** JSON Web Token (JWT)
- **Security:** bcrypt
- **API Testing:** Postman
- **Version Control:** Git & GitHub

## 📂 Project Structure

```text
Blog-Api-Application/
├── config/
│   └── db.js
├── controllers/
├── middleware/
├── models/
├── routes/
├── utils/
├── app.js
├── server.js
├── package.json
├── .env
└── .gitignore
```

## ⚙️ Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/interiorsourav466/Blog-Api-Application.git
cd Blog-Api-Application
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env` file in the root directory.

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
```

### 4. Start the application

```bash
npm start
```

## 🔐 Authentication

The application uses JWT-based authentication to secure protected routes.

Include the token in the request header:

```text
Authorization: Bearer YOUR_JWT_TOKEN
```

## 🏗️ Application Architecture

The project follows a modular MVC-inspired architecture to ensure maintainability, scalability, and separation of concerns.

- **Models:** Database schemas and relationships.
- **Controllers:** Business logic and request handling.
- **Routes:** API endpoint definitions.
- **Middleware:** Authentication, authorization, and error handling.
- **Utils:** Reusable helper functions.
- **Config:** Database configuration.

## 🔮 Future Improvements

- Blog search and filtering
- Pagination
- Image upload using Cloudinary
- Redis caching
- API rate limiting
- Swagger API documentation
- Docker containerization
- AWS deployment
- React.js frontend integration

## 👨‍💻 Author

**Sourav Halder**

- [GitHub](https://github.com/interiorsourav466)
- [LinkedIn](https://www.linkedin.com/in/interiorsourav/)

## ⭐ Support

If you find this project helpful, consider giving it a star!
