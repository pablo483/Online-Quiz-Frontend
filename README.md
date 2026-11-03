# Online Quiz Frontend

Responsive single-page web client for the **Online Quiz & Automatic Grading Platform**, built with **React 19**, **Vite 7**, and **Tailwind CSS v4**.

- **Backend API Repository:** [pablo483/online-quiz-backend](https://github.com/pablo483/online-quiz-backend) (Spring Boot + MySQL + JWT)

## Features

- **JWT Auth Flow:** User registration, login, role-aware navigation (`authContext`), and Axios request interceptors (`axiosInstance.js`).
- **Interactive Quiz Experience:** Browse categories and subcategories, attempt multiple-choice questions with instant grading feedback, and view answered state.
- **Admin Management Views:** Manage categories, subcategories, questions, and users (`UserManagement.jsx`).

## Tech Stack

- **UI:** React 19, React Router v7, Tailwind CSS v4, Lucide Icons, React Toastify
- **HTTP & Auth:** Axios, `jwt-decode`
- **Build Tool:** Vite 7

## Getting Started Locally

1. Start the backend server first — see [online-quiz-backend](https://github.com/pablo483/online-quiz-backend) (`http://localhost:8080`).
2. Install dependencies and start the Vite dev server:
   ```bash
   git clone https://github.com/pablo483/Online-Quiz-Frontend.git
   cd Online-Quiz-Frontend
   npm install
   npm run dev
   ```
3. Open `http://localhost:5173` in your browser.

## Author

**Sudarshan GC** — [GitHub](https://github.com/pablo483)
