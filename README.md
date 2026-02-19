# 📚 Personalized Learning Progress & Recommendation System

This is a **full-stack personalized learning system** that allows students to:
- Log in using a student ID  
- View available learning topics  
- Attempt quizzes  
- Track performance  
- Get personalized topic recommendations based on quiz results  

The project is built using **React (Frontend)**, **Node.js + Express (Backend)**, and **SQLite (Database)**.

---

## 🛠️ Tech Stack

### Frontend
- React.js
- React Router
- Axios

### Backend
- Node.js
- Express.js
- SQLite3

---

## 📁 Project Structure
- personalized-learning-system/
  - backend/
    - db.js
    - server.js
    - learning.db
    - routes/
      - authRoutes.js
      - quizRoutes.js
      - recommendationRoutes.js
      - topicRoutes.js
 
  - frontend/
    - src/
    - pages/
      - Login.js
      - Home.js
      -  Dashboard.js
      -  Quiz.js
    - services/
      - api.js
    - context/
      - StudentContext.js
    -  App.js
    - package.json

  - README.md


---

## ⚙️ Prerequisites

Make sure the following are installed on your system:

- **Node.js** (v16 or above)
- **npm** (comes with Node.js)
- **Git**

Check installation using:
```bash
node -v
npm -v
git --version
```

## 🚀 How to Run the Project (Local Setup)
### 1️⃣ Clone the Repository
git clone https://github.com/SumaLatha2023/personalized-learning-system.git
cd personalized-learning-system
### 2️⃣ Backend Setup
cd backend
npm install
Start the backend server:
node server.js
Backend will run at:
http://localhost:5000
You should see:
SQLite database connected
Server running on port 5000

### 3️⃣ Frontend Setup
Open a new terminal:
cd frontend
npm install
npm start
Frontend will run at:
http://localhost:3000
### Login Credentials (Sample)
Use the default test user:
Student ID: U55
Password: 123456

### Features
- Student login authentication
- Topic listing on Home page
- Quiz attempt per topic
- Score calculation
- Recommendation engine based on performance
- Dashboard showing:
  - Student ID
  - Current level
  - Recommended topic
  - Difficulty adjustment

### Database
- Database used: SQLite
- File: backend/learning.db
- Tables:
  - users
  - topics
  - quiz_attempts
  - recommendations

The database is auto-created when the backend starts.

### Author
Sumalatha
