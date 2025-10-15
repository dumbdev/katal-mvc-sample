import {RequestContext} from "katal";
import {IncomeModel} from "../../models/Income";
import {BaseAuthController} from "../auth/BaseAuthController";

export class GetIncomeController extends BaseAuthController {
    async handle(context: RequestContext) {
        if (!this.user) {
            return this.error("Unauthorized", 401);
        }
        const id = context.params.id;
        const income = await IncomeModel.findUnique({
            where: { id, userId: this.user.id as string }
        });
        if (!income) {
            return this.error("Income not found", 404);
        }
        return this.success(income);
    }
}

