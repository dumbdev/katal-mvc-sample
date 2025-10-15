import {Auth, Controller, RequestContext} from "katal";
import {UserModel} from "../../models";
import bcrypt from "bcryptjs";
import app from "../../index";
import * as yup from "yup";

const registerSchema = yup.object({
    email: yup.string().email().required(),
    password: yup.string().min(6).required(),
    firstName: yup.string().optional(),
    lastName: yup.string().optional(),
});

export class RegisterController extends Controller {
    async handle(context: RequestContext) {
        try {
            const {
                email,
                password,
                firstName,
                lastName
            } = await registerSchema.validate(context.body, {abortEarly: false});
            // Check if user already exists
            const existingUser = await UserModel.findUnique({where: {email: email.toLowerCase()}});
            if (existingUser) {
                return this.error("User already exists with this email", 409);
            }
            // Hash password
            const hashedPassword = await bcrypt.hash(password, 12);
            // Create user
            const user = await UserModel.create({
                data: {
                    email: email.toLowerCase(),
                    password: hashedPassword,
                    firstName: firstName ?? '',
                    lastName: lastName ?? '',
                    isEmailVerified: false,
                    role: "user",
                },
            });
            const auth = app.resolve<Auth>("auth");
            const token = await auth.generateToken(user);
            // Remove password from response
            const userResponse = {
                id: user.id,
                email: user.email,
                firstName: user.firstName,
                lastName: user.lastName,
                role: user.role,
                isEmailVerified: user.isEmailVerified,
                createdAt: user.createdAt,
                token,
            };
            return this.success({user: userResponse, message: "User registered successfully"});
        } catch (err: any) {
            if (err instanceof yup.ValidationError) {
                return this.validationError(err.errors);
            }
            return this.error(err.message || "Registration failed", 500);
        }
    }
}