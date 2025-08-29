# EV Fullstack Assignment 🚀

This project is a fullstack application built with:

- **Frontend:** React (Vite + Axios + Bootstrap)
- **Backend:** Laravel (API with MySQL)
- **Database:** MySQL (Workbench or CLI)

---

## 📂 Project Structure

cd ev-fullstack-assignment

Backend (Laravel)
Install Dependencies
cd backend-laravel
composer install


Configure Environment
Copy .env.example to .env and update database credentials:
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=ev_assignment

Generate App Key
php artisan key:generate

Run Migrations
php artisan migrate

Start Backend Server
php artisan serve

Frontend (React + Vite)

Install Dependencies
cd ../frontend-react
npm install

Install Axios & Bootstrap
npm install axios bootstrap react-bootstrap

Configure API Base URL

Inside frontend-react/src/services/api.js (example):

import axios from "axios";

const api = axios.create({
  baseURL: "http://127.0.0.1:8000/api", // Laravel backend API
});

export default api;

Start Frontend Server
npm run dev


API Example (Laravel → React)
Example API Route (Laravel routes/api.php)
Route::get('/users', [UserController::class, 'index']);

Example React API Call
import api from "../services/api";

const fetchUsers = async () => {
  const response = await api.get("/users");
  console.log(response.data);
};

Packages Used
Backend (Laravel)

Laravel Framework

MySQL

Sanctum (if auth needed)

Frontend (React)

axios → API calls

bootstrap → Styling

react-bootstrap → UI components

Run the Project (Quick Start)

Start MySQL (via XAMPP / Workbench).

Run Laravel backend:

cd backend-laravel
php artisan serve


Run React frontend:

cd frontend-react
npm run dev


Open http://127.0.0.1:5173
 in browser.
DB_USERNAME=root
DB_PASSWORD=
