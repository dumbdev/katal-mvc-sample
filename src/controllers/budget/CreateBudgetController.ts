import {RequestContext} from "katal";
import {BudgetModel} from "../../models/Budget";
import {BaseAuthController} from "../auth/BaseAuthController";
import * as yup from "yup";

const createBudgetSchema = yup.object({
    name: yup.string().required(),
    categoryId: yup.string().required(),
    amount: yup.number().min(0).required(),
    currency: yup.string().default("USD"),
    period: yup.string().oneOf(["monthly", "weekly", "yearly"]).default("monthly"),
    startDate: yup.date().optional(),
    alertThreshold: yup.number().min(0).max(100).optional(),
});

export class CreateBudgetController extends BaseAuthController {
    async handle(context: RequestContext) {
        try {
            if (!this.user) {
                return this.error("Unauthorized", 401);
            }
            const data = await createBudgetSchema.validate(context.body, {abortEarly: false});
            const budget = await BudgetModel.create({
                data: {
                    name: data.name,
                    categoryId: data.categoryId,
                    amount: data.amount,
                    currency: data.currency || "USD",
                    period: data.period || "monthly",
                    startDate: data.startDate || new Date(),
                    alertThreshold: data.alertThreshold,
                    userId: this.user.id as string,
                }
            });
            return this.success(budget);
        } catch (err: any) {
            if (err instanceof yup.ValidationError) {
                return this.validationError(err.errors);
            }
            // Prisma error handling
            if (err.code && err.meta) {
                return this.error(`Prisma error: ${err.code} - ${JSON.stringify(err.meta)}`, 500);
            }
            return this.error(err.message || "Failed to create budget", 500);
        }
    }
}
