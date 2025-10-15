# Expense Manager API

A comprehensive expense management application built with **Katal framework**, **Bun**, and **Prisma**. This API provides full-featured expense tracking, budgeting, reporting, and user management capabilities.

## 🚀 Features

### Core Features
- ✅ **User Authentication** - JWT-based registration, login, and profile management
- ✅ **Expense Tracking** - Full CRUD operations for expenses with categorization
- ✅ **Budget Management** - Create, track, and monitor budgets with insights
- ✅ **Financial Reporting** - Comprehensive reports, trends, and analytics
- ✅ **Data Export** - Export data in CSV and JSON formats
- ✅ **Multi-currency Support** - Track expenses in different currencies
- ✅ **Receipt Management** - Support for receipt uploads and OCR
- ✅ **Split Expenses** - Share expenses with other users

### Technical Features
- 🛡️ **Security** - JWT authentication, rate limiting, CORS, input validation
- 📊 **Database** - PostgreSQL with Prisma ORM
- 🚀 **Performance** - Built with Bun runtime for optimal performance
- 📦 **TypeScript** - Full type safety throughout the application
- 🔧 **Modular Architecture** - Clean separation of concerns

## 📋 Prerequisites

- **Bun** runtime (recommended) or **Node.js** 16+
- **PostgreSQL** database

## 🛠️ Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd expense-manager
   ```

2. **Install dependencies**
   ```bash
   bun install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   ```

   Update the `.env` file with your configuration:
   ```env
   NODE_ENV=development
   PORT=3000
   DATABASE_URL="postgresql://USER:PASSWORD@localhost:5432/expense_manager"
   JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
   FRONTEND_URL=http://localhost:3000
   ```

4. **Run database migrations**
   ```bash
   bunx prisma migrate deploy
   ```

5. **Seed the database**
   ```bash
   bun run src/utils/seed.ts
   ```

## 🚀 Running the Application

### Development Mode (Hot Reload)
```bash
bun run dev
```

### Production Mode
```bash
# Build the application
bun run build

# Start the server
bun run start
```

The API will be available at `http://localhost:3000`

## 📚 API Documentation

### Authentication Endpoints

#### Register User
```http
POST /auth/register
Content-Type: application/json
{
  "email": "user@example.com",
  "password": "password123",
  "firstName": "John",
  "lastName": "Doe"
}
```

#### Login
```http
POST /auth/login
Content-Type: application/json
{
  "email": "user@example.com",
  "password": "password123"
}
```

#### Get Profile
```http
GET /auth/profile
Authorization: Bearer <your-jwt-token>
```

### Expense Management

#### Get All Expenses
```http
GET /expenses
Authorization: Bearer <your-jwt-token>
```

#### Create Expense
```http
POST /expenses
Authorization: Bearer <your-jwt-token>
Content-Type: application/json
{
  "amount": 25.50,
  "currency": "USD",
  "categoryId": 1,
  "description": "Lunch at restaurant",
  "date": "2024-01-15T12:00:00Z"
}
```

#### Update Expense
```http
PUT /expenses/:id
Authorization: Bearer <your-jwt-token>
Content-Type: application/json
{
  "description": "Updated description",
  "amount": 30.00
}
```

#### Delete Expense
```http
DELETE /expenses/:id
Authorization: Bearer <your-jwt-token>
```

### Category Management

#### Get Categories
```http
GET /categories
Authorization: Bearer <your-jwt-token>
```

#### Create Category
```http
POST /categories
Authorization: Bearer <your-jwt-token>
Content-Type: application/json
{
  "name": "Custom Category"
}
```

### Budget Management

#### Create Budget
```http
POST /budgets
Authorization: Bearer <your-jwt-token>
Content-Type: application/json
{
  "name": "Monthly Food Budget",
  "categoryId": 1,
  "amount": 500,
  "currency": "USD",
  "period": "monthly",
  "startDate": "2024-01-01T00:00:00Z"
}
```

#### Get Budget Insights
```http
GET /budgets/insights
Authorization: Bearer <your-jwt-token>
```

## 🔧 Available Scripts

- `bun run build` - Build the TypeScript application
- `bun run start` - Start the production server
- `bun run dev` - Start development server with hot reload
- `bun run lint` - Run linting
- `bun run test` - Run tests
- `bunx prisma migrate deploy` - Run database migrations
- `bun run src/utils/seed.ts` - Seed the database

## 🏗️ Project Structure

```
src/
├── controllers/
│   ├── auth/
│   │   ├── BaseAuthController.ts
│   │   ├── LoginController.ts
│   │   └── RegisterController.ts
│   ├── expenses/
│   │   ├── CreateExpenseController.ts
│   │   ├── DeleteExpenseController.ts
│   │   ├── GetAllExpensesController.ts
│   │   └── GetExpenseController.ts
├── models/
│   ├── User.ts
│   ├── Expense.ts
│   ├── Category.ts
│   ├── Budget.ts
│   └── Income.ts
├── services/
├── types/
├── utils/
│   ├── database.ts
│   └── seed.ts
└── index.ts
```

## 🔒 Security Features

- JWT-based authentication with configurable expiration
- Password hashing using bcrypt
- Rate limiting
- CORS configuration
- Input validation and sanitization

## 🚀 Deployment

### Environment Variables for Production

```env
NODE_ENV=production
PORT=3000
DATABASE_URL="postgresql://USER:PASSWORD@localhost:5432/expense_manager"
JWT_SECRET=your-very-secure-production-secret
FRONTEND_URL=https://yourdomain.com
```

### Using Docker

```dockerfile
FROM oven/bun:latest
WORKDIR /app
COPY package.json bun.lock ./
RUN bun install --production
COPY . .
RUN bun run build
EXPOSE 3000
CMD ["bun", "run", "start"]
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

If you encounter any issues or need help:
1. Check the [Issues](../../issues) page
2. Create a new issue with detailed information
3. Contact the maintainers

## 🔄 Changelog

### v1.0.0
- Initial release with full expense management functionality
- Katal framework integration
- PostgreSQL database support via Prisma
- JWT authentication
- Comprehensive API endpoints
- Budget tracking and insights
- Financial reporting and analytics
