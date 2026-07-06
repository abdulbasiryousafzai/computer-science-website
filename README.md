# CS Final Project — Faculty Portal

A full-stack faculty/student portal built with **Laravel (backend)** and a **React (frontend) SPA**.

---

## ✨ Features

- Browse academic content such as **departments, teachers, subjects, results, research, seminars, news, internships**, and **student projects**.
- Download documents (files stored in the backend and exposed through a dedicated download flow).
- Admin tools (including user management).
- Admin settings update flows via REST APIs (create / update / delete).

---

## 🧰 Tech Stack

- **Backend:** Laravel (PHP)
- **Frontend:** React + Vite
- **API:** JSON REST endpoints
- **Authentication/Security:** Laravel Fortify / Sanctum (as configured in the project)

---

## 📁 Project Structure (high level)

- `backend/` — Laravel application (controllers, models, migrations, routes)
- `frontend/` — React application (components, data sources, styling)

---

## 🚀 Getting Started

> You will need two terminals: one for the backend and one for the frontend.

### 1) Backend (Laravel)

1. Go to `backend/`
2. Install dependencies:
   ```bash
   composer install
   ```
3. Copy environment file and configure:
   ```bash
   copy .env.example .env
   ```
4. Generate app key:
   ```bash
   php artisan key:generate
   ```
5. Run migrations:
   ```bash
   php artisan migrate --force
   ```
6. Start the server:
   ```bash
   php artisan serve
   ```

### 2) Frontend (React)

1. Go to `frontend/`
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start dev server:
   ```bash
   npm run dev
   ```

---

## 🔐 Admin/User Management (Example Endpoints)

The project uses endpoints for admin CRUD operations.

- **Fetch users**: `GET /api/V1/user`
- **Create user**: `POST /api/V1/register`
- **Update user**: `PUT /api/V1/users/{id}`
- **Delete user**: `DELETE /api/V1/users/{id}`

Note: the returned user resource includes `id`, `name`, and `email` (no password field).

---

## 📥 Downloads

The backend includes a download controller/model and migrations for storing downloads.

If your frontend download UI is enabled, it should call the relevant backend endpoint and use the file URL returned by the API.

---

## 🧪 Testing

From `backend/`:
```bash
php artisan test
```

---

## 🤝 Contributing

1. Fork the repo
2. Create your feature branch
3. Commit changes
4. Open a pull request

---

## 📄 License

MIT

