import {RequestContext} from "katal";
import {BudgetModel} from "../../models/Budget";
import {BaseAuthController} from "../auth/BaseAuthController";
import * as yup from "yup";

const getAllBudgetsSchema = yup.object({
    page: yup.number().min(1).default(1),
    limit: yup.number().min(1).max(100).default(10),
    sortBy: yup.string().oneOf(["date", "amount", "name", "createdAt"]).default("date"),
    sortOrder: yup.string().oneOf(["asc", "desc"]).default("desc"),
    categoryId: yup.string().optional(),
    startDate: yup.date().optional(),
    endDate: yup.date().optional(),
    minAmount: yup.number().min(0).optional(),
    maxAmount: yup.number().min(0).optional(),
    search: yup.string().optional(),
});

export class GetAllBudgetsController extends BaseAuthController {
    async handle(context: RequestContext) {
        if (!this.user) {
            return this.error("Unauthorized", 401);
        }
        const query = await getAllBudgetsSchema.validate(context.query, {abortEarly: false});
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
        const where: any = { userId: this.user.id };
        if (categoryId) where.categoryId = categoryId;
        if (startDate || endDate) {
            where.startDate = {};
            if (startDate) where.startDate.gte = startDate;
            if (endDate) where.startDate.lte = endDate;
        }
        if (minAmount !== undefined) {
            where.amount = { ...(where.amount || {}), gte: minAmount };
        }
        if (maxAmount !== undefined) {
            where.amount = { ...(where.amount || {}), lte: maxAmount };
        }
        if (search) {
            where.name = { contains: search, mode: 'insensitive' };
        }
        // Only allow valid sortBy fields
        const validSortFields = ['name', 'amount', 'createdAt', 'updatedAt', 'startDate', 'endDate'];
        const orderByField = validSortFields.includes(sortBy) ? sortBy : 'createdAt';
        const budgets = await BudgetModel.findMany({
            where,
            orderBy: { [orderByField]: sortOrder },
            skip: (page - 1) * limit,
            take: limit,
        });
        const total = await BudgetModel.count({ where });
        const totalPages = Math.ceil(total / limit);
        return this.success({
            data: budgets,
            pagination: {
                total,
                page,
                limit,
                totalPages
            }
        });
    }
}
