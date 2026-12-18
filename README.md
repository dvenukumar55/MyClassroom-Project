# 🎓 MyClassroom – Classroom Management Portal

A full-stack MERN classroom management application designed to improve communication and resource sharing between faculty and students.

## 📌 Project Overview

MyClassroom is a web-based classroom management portal where faculty can publish announcements, upload study materials, and manage classroom resources. Students can securely log in to view announcements and access learning materials.

The application uses role-based authentication to provide different features and permissions for faculty and students.

## 🚀 Features

### 👨‍🏫 Faculty
- Secure faculty registration and login
- Create classroom announcements
- View and delete announcements
- Upload study materials
- View and delete uploaded files
- Manage classroom resources

### 👨‍🎓 Students
- Secure student registration and login
- View classroom announcements
- Access and download study materials
- View shared classroom updates

### 🔐 Authentication & Security
- JWT-based authentication
- Role-based access control (Faculty / Student)
- Password hashing using bcryptjs
- Protected API routes
- Input validation and error handling
- Authorization for faculty-only operations

## 🛠️ Tech Stack

| Category | Technologies |
|---|---|
| Frontend | React.js, HTML, CSS, JavaScript |
| Build Tool | Vite |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas |
| ODM | Mongoose |
| Authentication | JSON Web Tokens (JWT) |
| Password Security | bcryptjs |
| File Uploads | Multer |
| API Communication | Axios |
| Version Control | Git & GitHub |

## 📂 Project Structure

```text
MyClass/
│
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── announcementController.js
│   │   └── fileController.js
│   ├── middleware/
│   │   └── authMiddleware.js
│   ├── models/
│   │   ├── user.js
│   │   ├── announcement.js
│   │   └── file.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── announcementRoutes.js
│   │   └── fileRoutes.js
│   ├── uploads/
│   ├── .env
│   ├── .gitignore
│   ├── package.json
│   └── server.js
│
├── client/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── public/
│   ├── index.html
│   └── package.json
│
├── frontend/
│   └── Original HTML, CSS and JavaScript frontend
│
└── README.md
```

## ⚙️ Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/dvenukumar55/MyClassroom-Project.git
cd MyClass
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
```

Start the backend:

```bash
npm start
```

Backend runs at:

`http://localhost:5000`

### 3. Frontend Setup

Open another terminal:

```bash
cd client
npm install
npm run dev
```

Open the Vite development URL displayed in your terminal, usually:

`http://localhost:5173`

## 🔗 API Endpoints

| Method | Endpoint | Description | Access |
|---|---|---|---|
| POST | `/api/auth/register` | Register a user | Public |
| POST | `/api/auth/login` | Login | Public |
| GET | `/api/auth/profile` | Get protected profile | Authenticated |
| GET | `/api/announcements` | Get announcements | Public |
| POST | `/api/announcements` | Create announcement | Faculty |
| DELETE | `/api/announcements/:id` | Delete announcement | Faculty |
| GET | `/api/files` | Get study materials | Public |
| POST | `/api/files` | Upload study material | Faculty |
| DELETE | `/api/files/:id` | Delete study material | Faculty |

## 🔑 User Roles

**Faculty**
- Can create and delete announcements.
- Can upload and delete study materials.
- Can manage classroom resources.

**Student**
- Can view announcements.
- Can access and download study materials.
- Cannot perform faculty-only operations.



## 🌐 Deployment

The project uses MongoDB Atlas for cloud database management.

Deployment configuration for the React frontend and Node.js backend can be added here once the application is deployed and verified.

## 👨‍💻 Developer

**D. Venukumar**

B.Tech – Computer Science and Engineering

GitHub: [dvenukumar55](https://github.com/dvenukumar55)

LinkedIn: [Dandetikar Venukumar](https://www.linkedin.com/in/dandetikar-venukumar/)

## 📄 License

This project is developed for educational purposes.