# FitLife Admin Panel

A modern SPA admin dashboard for managing the **FitLife Fitness Application**.

Built with Laravel, Inertia.js, React, Tailwind CSS, and Firebase.

## 🚀 Features

### Authentication

* Firebase Email/Password Authentication
* Protected admin routes
* Automatic redirect based on authentication state

### Blog Management

Admin can:

* Create blogs
* View all blogs
* Edit blogs
* Delete blogs

Blog fields:

* Title
* Description
* Image URL
* Content

### Video Management

Admin can:

* Add fitness videos
* View videos
* Edit videos
* Delete videos

Video fields:

* Title
* Description
* YouTube URL

---

# 📸 Screenshots

## Login Page

![Login Page](screenshots/login.png)

## Dashboard

![Dashboard](screenshots/dashboard.png)

## Blog Management

![Blogs](screenshots/blogs.png)

## Video Management

![Videos](screenshots/videos.png)

---

# 🛠️ Technologies Used

## Frontend

* React
* Inertia.js
* Tailwind CSS
* Vite

## Backend

* Laravel 13

## Database & Authentication

* Firebase Authentication
* Firebase Firestore

---

# 📂 Project Structure

```
fitness-admin
│
├── app
├── resources
│   └── js
│       ├── Components
│       ├── Layouts
│       └── Pages
│           ├── Blogs
│           ├── Videos
│           └── Login.jsx
│
├── routes
│
├── public
│
├── package.json
└── composer.json
```

---

# ⚙️ Installation Guide

## 1. Clone Repository

```bash
git clone https://github.com/iamakib/fitness-admin.git

cd fitness-admin
```

---

## 2. Install Laravel Dependencies

```bash
composer install
```

---

## 3. Install Node Packages

```bash
npm install
```

---

## 4. Environment Setup

Create `.env` file:

```bash
cp .env.example .env
```

Generate Laravel key:

```bash
php artisan key:generate
```

---

## 5. Firebase Configuration

Create Firebase project and enable:

* Authentication
* Firestore Database

Add your Firebase configuration in:

```
resources/js/firebase.js
```

---

## 6. Run Project

Start Laravel:

```bash
php artisan serve
```

Start Vite:

```bash
npm run dev
```

Open:

```
http://127.0.0.1:8000
```

---

# 🔐 Security Notes

* Firebase Authentication is used for admin login.
* Firestore rules should be configured properly before production deployment.
* `.env` files should never be uploaded to GitHub.

---

# 🎯 Future Improvements

* Rich text editor for blog content
* Image upload support
* Dashboard analytics
* Multiple admin roles
* Search and filtering
* Deployment configuration

---

# 👨‍💻 Author

**MD. Akib**

Computer Science & Engineering Student
University of Rajshahi
---

# 📄 License

This project is created for learning and portfolio purposes.
