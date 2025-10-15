import { describe, it, expect, beforeAll } from 'bun:test';
import { app } from './index';
import { fetch } from 'undici';

let token = '';
let createdCategoryId = '';
let createdBudgetId = '';
let createdIncomeId = '';
let createdExpenseId = '';

const baseUrl = 'http://localhost:3000';
const testUser = {
  email: `testuser${Date.now()}@example.com`,
  password: 'TestPassword123!',
  firstName: 'Test',
  lastName: 'User'
};

describe('Expense Manager API', () => {
  beforeAll(async () => {
    // Register and login user
    await fetch(`${baseUrl}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(testUser)
    });
    const loginRes = await fetch(`${baseUrl}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: testUser.email, password: testUser.password })
    });
    const loginData = await loginRes.json();
    token = loginData.data.user.token;
    expect(token).toBeTruthy();
  });

  it('should create a category', async () => {
    const res = await fetch(`${baseUrl}/categories`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify({ name: 'Test Category', color: '#123456', icon: 'test' })
    });
    const data = await res.json();
    expect(res.status).toBe(200);
    expect(data.success || data.data).toBeTruthy();
    createdCategoryId = data.data?.id || data.id;
  });

  it('should get all categories', async () => {
    const res = await fetch(`${baseUrl}/categories`, {
      method: 'GET',
      headers: { Authorization: `Bearer ${token}` }
    });
    const data = await res.json();
    expect(res.status).toBe(200);
    expect(data.data).toBeDefined();
    expect(Array.isArray(data.data)).toBeTruthy();
    expect(data.pagination).toBeDefined();
  });

  it('should create a budget', async () => {
    const res = await fetch(`${baseUrl}/budgets`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify({ name: 'Test Budget', categoryId: createdCategoryId, amount: 1000, currency: 'USD', period: 'monthly', startDate: new Date().toISOString() })
    });
    const data = await res.json();
    expect(res.status).toBe(200);
    expect(data.success || data.data).toBeTruthy();
    createdBudgetId = data.data?.id || data.id;
  });

  it('should get all budgets', async () => {
    const res = await fetch(`${baseUrl}/budgets`, {
      method: 'GET',
      headers: { Authorization: `Bearer ${token}` }
    });
    const data = await res.json();
    if (res.status !== 200) {
      console.error('Budget GET error:', data);
    }
    expect(res.status).toBe(200);
    expect(data.data).toBeDefined();
    expect(Array.isArray(data.data)).toBeTruthy();
    expect(data.pagination).toBeDefined();
  });

  it('should create an income', async () => {
    const res = await fetch(`${baseUrl}/incomes`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify({ amount: 500, currency: 'USD', source: 'Job', categoryId: createdCategoryId, date: new Date().toISOString() })
    });
    const data = await res.json();
    expect(res.status).toBe(200);
    expect(data.success || data.data).toBeTruthy();
    createdIncomeId = data.data?.id || data.id;
  });

  it('should get all incomes', async () => {
    const res = await fetch(`${baseUrl}/incomes`, {
      method: 'GET',
      headers: { Authorization: `Bearer ${token}` }
    });
    const data = await res.json();
    if (res.status !== 200) {
      console.error('Income GET error:', data);
    }
    expect(res.status).toBe(200);
    expect(data.data).toBeDefined();
    expect(Array.isArray(data.data)).toBeTruthy();
    expect(data.pagination).toBeDefined();
  });

  it('should create an expense', async () => {
    const res = await fetch(`${baseUrl}/expenses`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify({ amount: 100, currency: 'USD', categoryId: createdCategoryId, description: 'Test Expense', date: new Date().toISOString(), paymentMethod: 'cash' })
    });
    const data = await res.json();
    expect(res.status).toBe(200);
    expect(data.success || data.data).toBeTruthy();
    createdExpenseId = data.data?.id || data.id;
  });

  it('should get all expenses', async () => {
    const res = await fetch(`${baseUrl}/expenses`, {
      method: 'GET',
      headers: { Authorization: `Bearer ${token}` }
    });
    const data = await res.json();
    if (res.status !== 200) {
      console.error('Expense GET error:', data);
    }
    expect(res.status).toBe(200);
    expect(data.data).toBeDefined();
    expect(Array.isArray(data.data)).toBeTruthy();
    expect(data.pagination).toBeDefined();
  });

  it('should delete the created expense', async () => {
    const res = await fetch(`${baseUrl}/expenses/${createdExpenseId}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` }
    });
    expect(res.status).toBe(200);
  });

  it('should delete the created category', async () => {
    const res = await fetch(`${baseUrl}/categories/${createdCategoryId}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` }
    });
    expect(res.status).toBe(200);
  });

  it('should delete the created budget', async () => {
    const res = await fetch(`${baseUrl}/budgets/${createdBudgetId}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` }
    });
    expect(res.status).toBe(200);
  });

  it('should delete the created income', async () => {
    const res = await fetch(`${baseUrl}/incomes/${createdIncomeId}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` }
    });
    expect(res.status).toBe(200);
  });
});
