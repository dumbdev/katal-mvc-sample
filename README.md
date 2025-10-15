# Expense Manager API (Katal MVC Sample)

This is a sample backend project demonstrating the use of the **Katal MVC framework** for building modern TypeScript APIs. The project implements a simple expense manager with authentication, CRUD for categories, budgets, incomes, and expenses, and uses Prisma ORM with PostgreSQL.

## 🚀 Features
- User registration and login (JWT-based)
- CRUD for categories, budgets, incomes, and expenses
- Pagination, filtering, and sorting for list endpoints
- Modular controller structure using Katal MVC
- Prisma ORM for database access
- Bun runtime for fast development

## 🛠️ Technologies
- [Katal MVC Framework](https://github.com/dumbdev/katal)
- TypeScript
- Bun
- Prisma ORM
- PostgreSQL

## 📋 Setup
1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd expense-manager
   ```
2. **Install dependencies**
   ```bash
   bun install
   ```
3. **Configure environment**
   - Copy `.env.example` to `.env` and set your database connection string and JWT secret.
4. **Run database migrations**
   ```bash
   bunx prisma migrate deploy
   ```
5. **Seed the database (optional)**
   ```bash
   bun run src/utils/seed.ts
   ```
6. **Start the server**
   ```bash
   bun run start
   ```

## 📚 Sample API Endpoints
- `POST /auth/register` — Register a new user
- `POST /auth/login` — Login and get JWT
- `POST /categories` — Create a category
- `GET /categories` — List categories (pagination, filtering)
- `POST /budgets` — Create a budget
- `GET /budgets` — List budgets
- `POST /incomes` — Create an income
- `GET /incomes` — List incomes
- `POST /expenses` — Create an expense
- `GET /expenses` — List expenses

All CRUD endpoints for categories, budgets, incomes, and expenses are protected by JWT authentication.

## 🏗️ Project Structure
```
src/
├── controllers/
│   ├── auth/
│   ├── expenses/
│   ├── category/
│   ├── budget/
│   └── income/
├── models/
├── utils/
├── index.ts
```

## 📝 License
MIT

---
This project is a sample backend for learning and demonstrating the Katal MVC framework. For more information, see the [Katal documentation](https://github.com/kataljs/katal).
