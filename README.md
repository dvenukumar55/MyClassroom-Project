# 🎓 MyClassroom – MERN Classroom Management Portal

## 1. Project Description

MyClassroom is a full-stack classroom management web application developed using the MERN stack. It provides a common platform for faculty and students to communicate, share learning resources, and manage classroom activities.

Faculty members can publish announcements, upload study materials, and manage classroom resources. Students can log in to view announcements and access or download shared materials.

The application implements JWT authentication and role-based access control to provide separate functionality for faculty and students.

**GitHub Repository:** https://github.com/dvenukumar55/MyClassroom-Project

---

## 2. Features and Functionality

### 👨‍🏫 Faculty Features
- Faculty registration and secure login.
- Create classroom announcements.
- View and delete announcements.
- Upload study materials.
- View and delete uploaded files.
- Manage classroom resources.

### 👨‍🎓 Student Features
- Student registration and secure login.
- View classroom announcements.
- Access uploaded study materials.
- Download learning resources.

### 🔐 Security Features
- JWT-based authentication.
- Role-based access control.
- Password hashing using bcryptjs.
- Protected backend routes.
- Input validation and error handling.
- Faculty-only authorization for content management.

---

## 3. Technologies Used

| Category | Technologies |
|---|---|
| Frontend | React.js, HTML, CSS, JavaScript |
| Build Tool | Vite |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas |
| ODM | Mongoose |
| Authentication | JSON Web Token (JWT) |
| Password Hashing | bcryptjs |
| File Upload | Multer |
| API Requests | Axios |
| Version Control | Git, GitHub |

---

## 4. Application Architecture

MyClassroom follows a client-server architecture.

### Architecture Flow

```text
        USER
         |
         v
  React.js Frontend
     (Vite)
         |
         | HTTP Requests (Axios)
         v
  Node.js + Express.js
         |
         v
  Authentication Middleware
      (JWT + Roles)
         |
         v
       Routes
         |
         v
     Controllers
         |
         v
      Mongoose
         |
         v
    MongoDB Atlas

  File Uploads
         |
         v
    Multer Middleware
         |
         v
   Backend Uploads Folder
```

### Main Modules

- **Frontend:** React components and pages handle login, registration, dashboards, announcements, and study materials.
- **Backend:** Express.js handles API requests and application logic.
- **Authentication:** JWT verifies authenticated users and their roles.
- **Database:** MongoDB stores user accounts, announcements, and file information.
- **File Management:** Multer handles study material uploads.

### Project Structure

```text
MyClass/
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── uploads/
│   ├── .env
│   ├── package.json
│   └── server.js
│
├── client/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   └── index.html
│
├── frontend/
│   └── Original HTML, CSS and JavaScript frontend
│
└── README.md
```

---

## 5. Setup and Installation

### Prerequisites

Install the following before running the application:

- Node.js and npm
- MongoDB Atlas account
- Git
- Visual Studio Code

### Step 1: Clone the Repository

```bash
git clone https://github.com/dvenukumar55/MyClassroom-Project.git
cd MyClassroom-Project
```

### Step 2: Install Backend Dependencies

```bash
cd backend
npm install
```

### Step 3: Configure Environment Variables

Create a `.env` file inside the `backend` folder.

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
```

Replace the example values with your own MongoDB connection string and a secure JWT secret.

**Important:** Never upload your `.env` file or expose database credentials in GitHub.

### Step 4: Install Frontend Dependencies

Open another terminal from the project root:

```bash
cd client
npm install
```

---

## 6. Instructions to Run the Application

### Start the Backend

Open a terminal:

```bash
cd backend
npm start
```

Backend server:

```text
http://localhost:5000
```

### Start the React Frontend

Open another terminal:

```bash
cd client
npm run dev
```

Open the local URL displayed by Vite, usually:

```text
http://localhost:5173
```

The frontend communicates with the backend through REST APIs.

---

## 7. API Endpoints

| HTTP Method | Endpoint | Functionality | Access |
|---|---|---|---|
| POST | `/api/auth/register` | Register user | Public |
| POST | `/api/auth/login` | User login | Public |
| GET | `/api/auth/profile` | Protected profile | Authenticated |
| GET | `/api/announcements` | View announcements | Public |
| POST | `/api/announcements` | Create announcement | Faculty |
| DELETE | `/api/announcements/:id` | Delete announcement | Faculty |
| GET | `/api/files` | View study materials | Public |
| POST | `/api/files` | Upload study material | Faculty |
| DELETE | `/api/files/:id` | Delete study material | Faculty |

---

## 8. Screenshots and Demonstration

Screenshots of the application's main features will be added below.

### Login Page
![login page](screenshots/login.png)

### Registration Page
![Registration page](screenshots/registrationPage.png)

### Faculty Dashboard
![faculty page](screenshots/facultyDashboard.png)


### Student Dashboard
![student page](screenshots/studentDashboard.png)


---

## 9. AI Development Experience – Code0

Code0 was used as an AI-powered coding assistant during the development of MyClassroom.

It helped with understanding existing code, generating and improving selected code sections, identifying errors, and improving the frontend interface.

AI-generated suggestions were reviewed and integrated into the existing project carefully. The application was also tested manually to verify functionality and resolve issues.

### Specific Tasks Where Code0 Was Used

**1. User Authentication and Password Security**
- Used Code0 to assist with implementing registration and login functionality.
- Improved password hashing using bcryptjs.
- Reviewed password validation and duplicate account checks.
- Tested registration and login using different user accounts.

**2. JWT Authentication and Role-Based Access**
- Used Code0 to assist with JWT authentication logic.
- Implemented and reviewed protected routes.
- Worked on separating faculty and student permissions.
- Verified that student accounts cannot perform faculty-only operations.

**3. Announcement Management**
- Used Code0 to assist with announcement API implementation and error handling.
- Worked on creating, retrieving, and deleting announcements.
- Independently tested faculty permissions and student access.

**4. Study Material Management**
- Used Code0 to assist with file upload and deletion functionality.
- Worked with Express, Multer, and MongoDB.
- Tested file upload, retrieval, and deletion.

**5. React Frontend and Dashboard Improvements**
- Used Code0 to assist with React login and registration UI improvements.
- Improved dashboard layout and styling.
- Fixed UI issues, including logout handling and sidebar/dashboard alignment.
- Verified the updated interface in the browser.

### What I Learned from Using AI

- How to use AI tools to understand and improve existing code.
- How to identify and debug errors instead of blindly accepting generated code.
- How frontend and backend components communicate.
- The importance of manually testing AI-assisted implementations.
- How to integrate AI-generated suggestions into an existing project while preserving its functionality.

**My approach:** AI-assisted development combined with independent code review, debugging, and functional testing.

---

## 10. Future Enhancements

- Real-time notifications.
- Student-faculty messaging.
- Password reset functionality.
- Improved file organization and search.
- Deployment of the complete MERN application.

---

## 11. Developer

**D. Venukumar**

B.Tech – Computer Science and Engineering

GitHub: [dvenukumar55](https://github.com/dvenukumar55)

LinkedIn: [Dandetikar Venukumar](https://www.linkedin.com/in/dandetikar-venukumar/)

---

## 12. License

This project is developed for educational purposes.