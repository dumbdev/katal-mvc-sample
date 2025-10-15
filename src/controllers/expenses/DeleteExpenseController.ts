import { RequestContext } from "katal";
import { ExpenseModel } from "../../models/Expense";
import { BaseAuthController } from "../auth/BaseAuthController";
import * as yup from "yup";

const deleteExpenseSchema = yup.object({
    id: yup.string().required(),
});

export class DeleteExpenseController extends BaseAuthController {
    async handle(context: RequestContext) {
        try {
            const { id } = await deleteExpenseSchema.validate(context.params, { abortEarly: false });
            // Find expense by id and userId
            const expense = await ExpenseModel.findUnique({
                where: { id },
            });
            if (!expense || expense.userId !== this.user!.id) {
                return this.error("Expense not found or not owned by user", 404);
            }
            await ExpenseModel.delete({
                where: { id },
            });
            return this.success({ message: "Expense deleted successfully" });
        } catch (err: any) {
            if (err instanceof yup.ValidationError) {
                return this.validationError(err.errors);
            }
            return this.error(err.message || "Failed to delete expense", 500);
        }
    }
}

