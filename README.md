# React Router Guards Demo (Clean Architecture)

## 📌 Overview
This project is a simple **demo application** built with **React, React Router, and Redux** that demonstrates how to manage routes using **authentication and role-based guards** under a **Clean Architecture** approach.  

The application ensures:
- Only authenticated users can access private routes.
- Specific roles (e.g., `ADMIN`) can access restricted sections like the Dashboard.
- Unauthorized users are redirected accordingly.

---

## 🛠️ Tech Stack
- **React 18+**
- **React Router v6**
- **Redux Toolkit**
- **TypeScript**
- **Lazy Loading & Suspense** for code splitting

---

## 📂 Project Structure

src/
├── App.tsx # Main application entry point
├── components/ # Reusable UI components
│ └── Logout/ # Logout component
├── guards/ # Route guards
│ ├── auth.guard.tsx # AuthGuard (checks login state)
│ └── role.guard.tsx # RoleGuard (checks user roles)
├── models/ # Enums & route constants
├── pages/ # Application pages
│ ├── Login/ # Public login page
│ └── Private/ # Private area with nested routes
│ └── Dashboard/ # Admin-only page
├── store/ # Redux store setup
└── utilities/ # Utilities (e.g., NotFound handler)

---

## 🔑 Core Features

### 1. **Public vs Private Routes**
- Public route: `/login` (accessible to anyone).
- Private routes: `/private/*` (requires authentication).

```tsx
<Route path={PublicRoutes.LOGIN} element={<Login />} />
<Route element={<AuthGuard privateRouteValidation={true} />}>
  <Route path={`${PrivateRoutes.PRIVATE}/*`} element={<Private />} />
</Route>
```