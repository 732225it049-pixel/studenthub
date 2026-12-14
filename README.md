# StudentHub – Student Management System

A full-stack college Student Management System built with **React.js (Vite)**, **Node.js**, **Express.js**, and **PostgreSQL**, ready for deployment on **Render**.

## Project Structure

```text
studentmanagement/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   ├── db.js
│   │   │   └── initDb.js
│   │   ├── controllers/
│   │   │   ├── dashboardController.js
│   │   │   └── studentController.js
│   │   ├── middleware/
│   │   │   ├── errorHandler.js
│   │   │   └── validateStudent.js
│   │   ├── routes/
│   │   │   ├── dashboardRoutes.js
│   │   │   └── studentRoutes.js
│   │   └── server.js
│   ├── .env.example
│   ├── package.json
│   └── schema.sql
├── frontend/
│   ├── public/
│   │   └── _redirects
│   ├── src/
│   │   ├── components/
│   │   │   ├── ConfirmModal.jsx
│   │   │   ├── Layout.jsx
│   │   │   ├── LoadingSpinner.jsx
│   │   │   ├── StudentForm.jsx
│   │   │   └── Toast.jsx
│   │   ├── pages/
│   │   │   ├── DashboardPage.jsx
│   │   │   ├── EditStudentPage.jsx
│   │   │   ├── HomePage.jsx
│   │   │   ├── RegisterStudentPage.jsx
│   │   │   ├── StudentListPage.jsx
│   │   │   └── StudentProfilePage.jsx
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── .env.example
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
├── render.yaml
└── README.md
```

## Features

- **Landing Page (`/`)**: StudentHub navigation, welcome banner, live database overview, features, about section, and college project footer.
- **Student Dashboard (`/dashboard`)**: Total registered students, total departments, average CGPA, year-wise counts, department-wise statistics, and recent registrations from PostgreSQL.
- **Student Registration (`/register`)**: Full personal, academic, technical, and profile details with client & server validation, duplicate register number prevention, Reset/Cancel/Submit actions.
- **Student Management (`/students`)**: Search by name or register number, filter by department/year/semester, pagination, CSV export, and delete confirmation modal.
- **Student Profile (`/students/:id`)**: Organized personal, academic, technical skills, projects, certifications, GitHub & LinkedIn links, plus Edit and Back actions.

## REST API Endpoints

- `GET /api/health` – Server and PostgreSQL health check
- `POST /api/students` – Register a new student
- `GET /api/students` – List students (supports `search`, `department`, `year`, `semester`, `page`, `limit`, `all`)
- `GET /api/students/:id` – Get a single student profile
- `PUT /api/students/:id` – Update a student record
- `DELETE /api/students/:id` – Delete a student record
- `GET /api/dashboard/stats` – Aggregated dashboard statistics

## Run Locally

### 1. Database Setup
Create a PostgreSQL database (e.g., `studenthub`). The backend automatically runs `backend/schema.sql` (`CREATE TABLE IF NOT EXISTS students`) on startup without deleting existing records.

### 2. Backend Setup
```bash
cd backend
npm install
cp .env.example .env
# Edit .env with your PostgreSQL DATABASE_URL
npm start
```

### 3. Frontend Setup
```bash
cd frontend
npm install
cp .env.example .env
# Ensure VITE_API_URL=http://localhost:5000
npm run dev
```

Open `http://localhost:5173` in your browser.

## Deploy on Render

### Option A: Using `render.yaml` Blueprint
1. Push this repository to GitHub.
2. In Render Dashboard, click **New +** → **Blueprint** and connect your GitHub repository.
3. Update `FRONTEND_URL` on `studenthub-backend` and `VITE_API_URL` on `studenthub-frontend` to match your deployed URLs.

### Option B: Manual Setup
1. **Render PostgreSQL**: Create a PostgreSQL instance and copy its **Internal Database URL**.
2. **Render Web Service (Backend)**:
   - Root Directory: `backend`
   - Build Command: `npm install`
   - Start Command: `npm start`
   - Environment Variables: `DATABASE_URL` (Internal Database URL), `DB_SSL=true`, `FRONTEND_URL` (your Static Site URL)
3. **Render Static Site (Frontend)**:
   - Root Directory: `frontend`
   - Build Command: `npm install && npm run build`
   - Publish Directory: `dist`
   - Environment Variable: `VITE_API_URL` (your Backend Web Service URL)
   - Rewrite Rule: `/*` → `/index.html` (already included in `frontend/public/_redirects`)
