import {Application, Controller, createAuthMiddleware} from 'katal';
import dotenv from 'dotenv';
import {Auth, createCorsMiddleware, createRateLimitMiddleware} from 'katal';
// Import controllers
import {RegisterController} from './controllers/auth/RegisterController';
import {LoginController} from './controllers/auth/LoginController';
import {CreateExpenseController} from './controllers/expenses/CreateExpenseController';
import {GetAllExpensesController} from './controllers/expenses/GetAllExpensesController';
import {GetExpenseController} from './controllers/expenses/GetExpenseController';
import {CreateCategoryController} from './controllers/category/CreateCategoryController';
import {GetAllCategoriesController} from './controllers/category/GetAllCategoriesController';
import {GetCategoryController} from './controllers/category/GetCategoryController';
import {UpdateCategoryController} from './controllers/category/UpdateCategoryController';
import {DeleteCategoryController} from './controllers/category/DeleteCategoryController';
import {CreateBudgetController} from './controllers/budget/CreateBudgetController';
import {GetAllBudgetsController} from './controllers/budget/GetAllBudgetsController';
import {GetBudgetController} from './controllers/budget/GetBudgetController';
import {UpdateBudgetController} from './controllers/budget/UpdateBudgetController';
import {DeleteBudgetController} from './controllers/budget/DeleteBudgetController';
import {CreateIncomeController} from './controllers/income/CreateIncomeController';
import {GetAllIncomesController} from './controllers/income/GetAllIncomesController';
import {GetIncomeController} from './controllers/income/GetIncomeController';
import Database from './utils/database';
import {DeleteExpenseController} from "./controllers/expenses/DeleteExpenseController";

// Load environment variables
dotenv.config();


// Initialize Katal app
const app = new Application({
    port: Number(process.env.PORT) || 3000
});

// Initialize auth with JWT
const auth = new Auth({
    secret: process.env.JWT_SECRET || 'fallback-secret'
});

// Register auth service in the container
app.singleton('auth', () => auth);
app.registerMiddleware('auth', createAuthMiddleware(auth));
// Global middleware
app.use(createCorsMiddleware({
    origin: process.env.FRONTEND_URL || 'http://localhost:3000',
    credentials: true
}));

// app.use(createRateLimitMiddleware({
//     windowMs: 15 * 60 * 1000, // 15 minutes
//     maxRequests: 5000
// }));

// Get router instance
const router = app.getRouter();

// Basic route
class RootController extends Controller {
    async handle() {
        return {message: 'Expense Manager API', version: '1.0.0', status: 'running'};
    }
}

router.get('/', RootController);

// Register routes
router.post('/auth/register', RegisterController);
router.post('/auth/login', LoginController);
router.group('/expenses', (router) => {
    router.post('', CreateExpenseController);
    router.get('', GetAllExpensesController);
    router.get('/:id', GetExpenseController);
    router.delete('/:id', DeleteExpenseController);
}, {middleware: ['auth']});
router.group('/categories', (router) => {
    router.post('', CreateCategoryController);
    router.get('', GetAllCategoriesController);
    router.get('/:id', GetCategoryController);
    router.put('/:id', UpdateCategoryController);
    router.delete('/:id', DeleteCategoryController);
}, {middleware: ['auth']});
router.group('/budgets', (router) => {
    router.post('', CreateBudgetController);
    router.get('', GetAllBudgetsController);
    router.get('/:id', GetBudgetController);
    router.put('/:id', UpdateBudgetController);
    router.delete('/:id', DeleteBudgetController);
}, {middleware: ['auth']});
router.group('/incomes', (router) => {
    router.post('', CreateIncomeController);
    router.get('', GetAllIncomesController);
    router.get('/:id', GetIncomeController);
    // You can add update/delete controllers here if implemented
}, {middleware: ['auth']});

// Initialize database connection
Database.getInstance().connect().catch(console.error);

// Start server
app.listen(Number(process.env.PORT) || 3000);
export default app;
// Graceful shutdown
process.on('SIGTERM', async () => {
    console.log('SIGTERM received, shutting down gracefully');
    await Database.getInstance().disconnect();
    process.exit(0);
});

process.on('SIGINT', async () => {
    console.log('SIGINT received, shutting down gracefully');
    await Database.getInstance().disconnect();
    process.exit(0);
});
