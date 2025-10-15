// User types
export interface IUser {
  _id?: string;
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  avatar?: string;
  isEmailVerified: boolean;
  role: 'user' | 'admin';
  createdAt?: Date;
  updatedAt?: Date;
}

// Expense types
export interface IExpense {
  _id?: string;
  userId: string;
  amount: number;
  currency: string;
  category: string;
  subcategory?: string;
  description: string;
  date: Date;
  location?: string;
  paymentMethod: 'cash' | 'card' | 'bank_transfer' | 'digital_wallet' | 'other';
  isRecurring: boolean;
  recurringFrequency?: 'daily' | 'weekly' | 'monthly' | 'yearly';
  tags: string[];
  receipt?: string; // File path or URL
  isBusinessExpense: boolean;
  taxDeductible: boolean;
  splitWith?: string[]; // User IDs for split expenses
  createdAt?: Date;
  updatedAt?: Date;
}

// Income types
export interface IIncome {
  _id?: string;
  userId: string;
  amount: number;
  currency: string;
  source: string;
  category: string;
  description: string;
  date: Date;
  isRecurring: boolean;
  recurringFrequency?: 'daily' | 'weekly' | 'monthly' | 'yearly';
  isTaxable: boolean;
  tags: string[];
  createdAt?: Date;
  updatedAt?: Date;
}

// Category types
export interface ICategory {
  _id?: string;
  name: string;
  icon: string;
  color: string;
  type: 'expense' | 'income' | 'both';
  parentCategory?: string;
  isDefault: boolean;
  userId?: string; // For custom categories
  createdAt?: Date;
  updatedAt?: Date;
}

// Budget types
export interface IBudget {
  userId: string;
  name: string;
  category: string;
  amount: number;
  currency: string;
  period: 'weekly' | 'monthly' | 'yearly';
  startDate: Date;
  endDate?: Date;
  alertThreshold: number; // Percentage (e.g., 80 for 80%)
  isActive: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

// Goal types
export interface IGoal {
  _id?: string;
  userId: string;
  name: string;
  description?: string;
  targetAmount: number;
  currentAmount: number;
  currency: string;
  targetDate: Date;
  category?: string;
  isAchieved: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

// Transaction types (for bank sync)
export interface ITransaction {
  _id?: string;
  userId: string;
  externalId: string; // From bank API
  accountId: string;
  amount: number;
  currency: string;
  description: string;
  date: Date;
  category?: string;
  merchant?: string;
  type: 'debit' | 'credit';
  status: 'pending' | 'completed' | 'failed';
  createdAt?: Date;
  updatedAt?: Date;
}

// Request/Response types
export interface AuthRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
}

export interface ExpenseRequest {
  amount: number;
  currency?: string;
  category: string;
  subcategory?: string;
  description: string;
  date?: Date;
  location?: string;
  paymentMethod?: 'cash' | 'card' | 'bank_transfer' | 'digital_wallet' | 'other';
  isRecurring?: boolean;
  recurringFrequency?: 'daily' | 'weekly' | 'monthly' | 'yearly';
  tags?: string[];
  receipt?: string;
  isBusinessExpense?: boolean;
  taxDeductible?: boolean;
  splitWith?: string[];
}

export interface BudgetRequest {
  name: string;
  category: string;
  amount: number;
  currency?: string;
  period: 'weekly' | 'monthly' | 'yearly';
  startDate: Date;
  endDate?: Date;
  alertThreshold?: number;
}

export interface ReportQuery {
  startDate: Date;
  endDate: Date;
  category?: string;
  groupBy?: 'day' | 'week' | 'month' | 'category';
}

// API Response types
export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}
