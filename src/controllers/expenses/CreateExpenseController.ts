import {RequestContext} from "katal";
import {Expense, ExpenseModel} from "../../models/Expense";
import {BaseAuthController} from "../auth/BaseAuthController";
import * as yup from "yup";

const createExpenseSchema = yup.object({
    amount: yup.number().min(0).required(),
    currency: yup.string().default("USD"),
    categoryId: yup.string().optional(),
    description: yup.string().required(),
    date: yup.date().optional(),
    location: yup.string().optional(),
    paymentMethod: yup.string().oneOf(["cash", "card", "bank_transfer", "digital_wallet", "other"]).default("cash"),
});

export class CreateExpenseController extends BaseAuthController {
    async handle(context: RequestContext) {
        if (!this.user) {
            return this.error("Unauthorized: user not found or not authenticated", 401);
        }
        try {
            const data = await createExpenseSchema.validate(context.body, {abortEarly: false});
            // Use null for categoryId if not provided or empty
            const validCategoryId = data.categoryId && data.categoryId.trim() !== "" ? data.categoryId : null;
            const expense = await ExpenseModel.create({
                data: {
                    userId: this.user.id as string,
                    amount: data.amount,
                    currency: data.currency || "USD",
                    categoryId: validCategoryId,
                    description: data.description ?? "",
                    date: data.date || new Date(),
                    paymentMethod: data.paymentMethod || "cash",
                },
                include: {
                    category: true,
                }
            });
            return this.success(expense);
        } catch (err: any) {
            if (err instanceof yup.ValidationError) {
                return this.validationError(err.errors);
            }
            return this.error(err.message || "Failed to create expense", 500);
        }
    }
}
