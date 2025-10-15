import {RequestContext} from "katal";
import {CategoryModel} from "../../models/Category";
import {BaseAuthController} from "../auth/BaseAuthController";
import * as yup from "yup";

const getAllCategoriesSchema = yup.object({
    page: yup.number().min(1).default(1),
    limit: yup.number().min(1).max(100).default(10),
    sortBy: yup.string().oneOf(["name", "createdAt", "updatedAt"]).default("name"),
    sortOrder: yup.string().oneOf(["asc", "desc"]).default("asc"),
    search: yup.string().optional(),
    type: yup.string().oneOf(["expense", "income", "both"]).optional(),
});

export class GetAllCategoriesController extends BaseAuthController {
    async handle(context: RequestContext) {
        if (!this.user) {
            return this.error("Unauthorized", 401);
        }
        const query = await getAllCategoriesSchema.validate(context.query, {abortEarly: false});
        const {
            page,
            limit,
            sortBy,
            sortOrder,
            search,
            type,
        } = query;
        // Build filter
        const where: any = { userId: this.user.id };
        if (type) where.type = type;
        if (search) where.name = { contains: search, mode: 'insensitive' };
        const categories = await CategoryModel.findMany({
            where,
            orderBy: { [sortBy]: sortOrder },
            skip: (page - 1) * limit,
            take: limit,
        });
        // Get total count for pagination
        const total = await CategoryModel.count({ where });
        const totalPages = Math.ceil(total / limit);
        return this.success({
            data: categories,
            pagination: {
                total,
                page,
                limit,
                totalPages
            }
        });
    }
}
