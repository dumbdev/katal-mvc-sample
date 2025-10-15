import {RequestContext} from "katal";
import {CategoryModel} from "../../models/Category";
import {BaseAuthController} from "../auth/BaseAuthController";
import * as yup from "yup";

const updateCategorySchema = yup.object({
    name: yup.string().optional(),
    color: yup.string().optional(),
    icon: yup.string().optional(),
});

export class UpdateCategoryController extends BaseAuthController {
    async handle(context: RequestContext) {
        if (!this.user) {
            return this.error("Unauthorized", 401);
        }
        const id = context.params.id;
        try {
            const data = await updateCategorySchema.validate(context.body, {abortEarly: false});
            const category = await CategoryModel.update({
                where: { id, userId: this.user.id as string},
                data
            });
            return this.success(category);
        } catch (err: any) {
            if (err instanceof yup.ValidationError) {
                return this.validationError(err.errors);
            }
            return this.error(err.message || "Failed to update category", 500);
        }
    }
}

