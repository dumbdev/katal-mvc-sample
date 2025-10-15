import {RequestContext} from "katal";
import {IncomeModel} from "../../models/Income";
import {BaseAuthController} from "../auth/BaseAuthController";
import * as yup from "yup";

const createIncomeSchema = yup.object({
    amount: yup.number().min(0).required(),
    currency: yup.string().default("USD"),
    source: yup.string().required(),
    categoryId: yup.string().optional(),
    description: yup.string().optional(),
    date: yup.date().optional(),
    isRecurring: yup.boolean().optional(),
    recurringFrequency: yup.string().oneOf(['daily', 'weekly', 'monthly', 'yearly']).optional(),
});

export class CreateIncomeController extends BaseAuthController {
    async handle(context: RequestContext) {
        try {
            if (!this.user) {
                return this.error("Unauthorized", 401);
            }
            const data = await createIncomeSchema.validate(context.body, {abortEarly: false});
            const createData: any = {
                userId: this.user.id as string,
                amount: data.amount,
                currency: data.currency,
                source: data.source,
                description: data.description || "",
                date: data.date || new Date(),
                isRecurring: data.isRecurring || false,
                recurringFrequency: data.recurringFrequency || null,
            };

            // Only include category relation if categoryId is provided
            if (data.categoryId) {
                createData.categoryId = data.categoryId;
            }

            const income = await IncomeModel.create({
                data: createData
            });
            return this.success(income);
        } catch (err: any) {
            if (err instanceof yup.ValidationError) {
                return this.validationError(err.errors);
            }
            // Prisma error handling
            if (err.code && err.meta) {
                return this.error(`Prisma error: ${err.code} - ${JSON.stringify(err.meta)}`, 500);
            }
            return this.error(err.message || "Failed to create income", 500);
        }
    }
}
