import {RequestContext} from "katal";
import {BudgetModel} from "../../models/Budget";
import {BaseAuthController} from "../auth/BaseAuthController";
import * as yup from "yup";

const updateBudgetSchema = yup.object({
    name: yup.string().optional(),
    categoryId: yup.string().optional(),
    amount: yup.number().min(0).optional(),
    currency: yup.string().optional(),
    period: yup.string().oneOf(["monthly", "weekly", "yearly"]).optional(),
    startDate: yup.date().optional(),
    alertThreshold: yup.number().min(0).max(100).optional(),
});

export class UpdateBudgetController extends BaseAuthController {
    async handle(context: RequestContext) {
        if (!this.user) {
            return this.error("Unauthorized", 401);
        }
        const id = context.params.id;
        try {
            const data = await updateBudgetSchema.validate(context.body, {abortEarly: false});
            const budget = await BudgetModel.update({
                where: { id, userId: this.user.id as string},
                data
            });
            return this.success(budget);
        } catch (err: any) {
            if (err instanceof yup.ValidationError) {
                return this.validationError(err.errors);
            }
            return this.error(err.message || "Failed to update budget", 500);
        }
    }
}

