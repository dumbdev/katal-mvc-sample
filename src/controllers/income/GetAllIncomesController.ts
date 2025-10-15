import {RequestContext} from "katal";
import {IncomeModel} from "../../models/Income";
import {BaseAuthController} from "../auth/BaseAuthController";
import * as yup from "yup";

const getAllIncomesSchema = yup.object({
    page: yup.number().min(1).default(1),
    limit: yup.number().min(1).max(100).default(10),
    sortBy: yup.string().oneOf(["date", "amount", "source", "createdAt"]).default("date"),
    sortOrder: yup.string().oneOf(["asc", "desc"]).default("desc"),
    categoryId: yup.string().optional(),
    startDate: yup.date().optional(),
    endDate: yup.date().optional(),
    minAmount: yup.number().min(0).optional(),
    maxAmount: yup.number().min(0).optional(),
    search: yup.string().optional(),
});

export class GetAllIncomesController extends BaseAuthController {
    async handle(context: RequestContext) {
        if (!this.user) {
            return this.error("Unauthorized", 401);
        }
        const query = await getAllIncomesSchema.validate(context.query, {abortEarly: false});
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
            where.date = {};
            if (startDate) where.date.gte = startDate;
            if (endDate) where.date.lte = endDate;
        }
        if (minAmount !== undefined) {
            where.amount = { ...(where.amount || {}), gte: minAmount };
        }
        if (maxAmount !== undefined) {
            where.amount = { ...(where.amount || {}), lte: maxAmount };
        }
        if (search) {
            where.source = { contains: search, mode: 'insensitive' };
        }
        // Only allow valid sortBy fields
        const validSortFields = ['amount', 'source', 'createdAt', 'updatedAt', 'date'];
        const orderByField = validSortFields.includes(sortBy) ? sortBy : 'createdAt';
        const incomes = await IncomeModel.findMany({
            where,
            orderBy: { [orderByField]: sortOrder },
            skip: (page - 1) * limit,
            take: limit,
        });
        const total = await IncomeModel.count({ where });
        const totalPages = Math.ceil(total / limit);
        return this.success({
            data: incomes,
            pagination: {
                total,
                page,
                limit,
                totalPages
            }
        });
    }
}
