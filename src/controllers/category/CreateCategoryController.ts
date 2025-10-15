import {RequestContext} from "katal";
import {CategoryModel} from "../../models/Category";
import {BaseAuthController} from "../auth/BaseAuthController";
import * as yup from "yup";

const createCategorySchema = yup.object({
    name: yup.string().required(),
    color: yup.string().optional(),
    icon: yup.string().optional(),
});

export class CreateCategoryController extends BaseAuthController {
    async handle(context: RequestContext) {
        try {
            if (!this.user) {
                return this.error("Unauthorized", 401);
            }
            const data = await createCategorySchema.validate(context.body, {abortEarly: false});
            const category = await CategoryModel.create({
                data: {
                    name: data.name,
                    color: data.color,
                    icon: data.icon,
                    userId: this.user.id as string,
                }
            });
            return this.success(category);
        } catch (err: any) {
            if (err instanceof yup.ValidationError) {
                return this.validationError(err.errors);
            }
            return this.error(err.message || "Failed to create category", 500);
        }
    }
}

