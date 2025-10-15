import {RequestContext} from "katal";
import {ExpenseModel} from "../../models";
import {BaseAuthController} from "../auth/BaseAuthController";
import * as yup from "yup";

const getExpenseSchema = yup.object({
    id: yup.string().required(),
});

export class GetExpenseController extends BaseAuthController {
    async handle(context: RequestContext) {
        try {
            const {id} = await getExpenseSchema.validate(context.params, {abortEarly: false});
            // Find expense by id and userId
            const expense = await ExpenseModel.findFirst({
                where: {id},
            });
            if (!expense || expense.userId !== this.user!.id) {
                return this.error("Expense not found", 404);
            }
            return this.success(expense);
        } catch (err:any) {
            if (err instanceof yup.ValidationError) {
                return this.validationError(err.errors);
            }
            return this.error(err.message || "Failed to fetch expense", 500);
        }
    }
}

