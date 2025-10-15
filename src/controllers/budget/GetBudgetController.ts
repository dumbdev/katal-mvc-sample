import {RequestContext} from "katal";
import {BudgetModel} from "../../models/Budget";
import {BaseAuthController} from "../auth/BaseAuthController";

export class GetBudgetController extends BaseAuthController {
    async handle(context: RequestContext) {
        if (!this.user) {
            return this.error("Unauthorized", 401);
        }
        const id = context.params.id;
        const budget = await BudgetModel.findUnique({
            where: { id, userId: this.user.id as string}
        });
        if (!budget) {
            return this.error("Budget not found", 404);
        }
        return this.success(budget);
    }
}

