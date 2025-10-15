import {RequestContext} from "katal";
import {ExpenseModel} from "../../models/Expense";
import {BaseAuthController} from "../auth/BaseAuthController";
import * as yup from "yup";

const getAllExpensesSchema = yup.object({
    page: yup.number().min(1).default(1),
    limit: yup.number().min(1).max(100).default(10),
    sortBy: yup.string().oneOf(["date", "amount", "category", "createdAt"]).default("date"),
    sortOrder: yup.string().oneOf(["asc", "desc"]).default("desc"),
    categoryId: yup.string().optional(),
    startDate: yup.date().optional(),
    endDate: yup.date().optional(),
    minAmount: yup.number().min(0).optional(),
    maxAmount: yup.number().min(0).optional(),
    search: yup.string().optional(),
});

export class GetAllExpensesController extends BaseAuthController {
    async handle(context: RequestContext) {
        try {
            if (!this.user) {
                return this.error("Unauthorized", 401);
            }
            const query = await getAllExpensesSchema.validate(context.query, {abortEarly: false});
            const {
                page,
                limit,
                sortBy,
                sortOrder,
                categoryId,
                startDate,
                endDate,
                minAmount,
                maxAmount,
                search,
            } = query;
            // Build Prisma filter
            const where: any = {userId: this.user.id};
            if (categoryId) where.categoryId = categoryId;
            if (startDate || endDate) {
                where.date = {};
                if (startDate) where.date.gte = startDate;
                if (endDate) where.date.lte = endDate;
            }
            if (minAmount !== undefined) {
                where.amount = {...(where.amount || {}), gte: minAmount};
            }
            if (maxAmount !== undefined) {
                where.amount = {...(where.amount || {}), lte: maxAmount};
            }
            if (search) {
                where.OR = [
                    {description: {contains: search, mode: "insensitive"}},
                    {location: {contains: search, mode: "insensitive"}},
                ];
            }
            // Pagination and sorting
            const skip = (page - 1) * limit;
            const orderBy = {[sortBy]: sortOrder};
            // Query expenses
            const [expenses, total] = await Promise.all([
                ExpenseModel.findMany({
                    where,
                    orderBy,
                    skip,
                    take: limit,
                }),
                ExpenseModel.count({where}),
            ]);
            return this.success({
                expenses,
                pagination: {
                    page,
                    limit,
                    total,
                    totalPages: Math.ceil(total / limit),
                },
            });
        } catch (err: any) {
            if (err instanceof yup.ValidationError) {
                return this.validationError(err.errors);
            }
            return this.error(err.message || "Failed to fetch expenses", 500);
        }
    }
}

