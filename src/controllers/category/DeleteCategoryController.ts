import {RequestContext} from "katal";
import {CategoryModel} from "../../models/Category";
import {BaseAuthController} from "../auth/BaseAuthController";

export class DeleteCategoryController extends BaseAuthController {
    async handle(context: RequestContext) {
        if (!this.user) {
            return this.error("Unauthorized", 401);
        }
        const id = context.params.id;
        await CategoryModel.delete({
            where: { id, userId: this.user.id as string}
        });
        return this.success({ deleted: true });
    }
}

