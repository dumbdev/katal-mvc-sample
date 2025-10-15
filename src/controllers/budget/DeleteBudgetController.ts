import {RequestContext} from "katal";
import {BudgetModel} from "../../models/Budget";
import {BaseAuthController} from "../auth/BaseAuthController";

export class DeleteBudgetController extends BaseAuthController {
    async handle(context: RequestContext) {
        if (!this.user) {
            return this.error("Unauthorized", 401);
        }
        const id = context.params.id;
        await BudgetModel.delete({
            where: { id, userId: this.user.id as string }
        });
        return this.success({ deleted: true });
    }
}

