import {RequestContext} from "katal";
import {CategoryModel} from "../../models/Category";
import {BaseAuthController} from "../auth/BaseAuthController";

export class GetCategoryController extends BaseAuthController {
    async handle(context: RequestContext) {
        if (!this.user) {
            return this.error("Unauthorized", 401);
        }
        const id = context.params.id;
        const category = await CategoryModel.findUnique({
            where: { id, userId: this.user.id as string}
        });
        if (!category) {
            return this.error("Category not found", 404);
        }
        return this.success(category);
    }
}

