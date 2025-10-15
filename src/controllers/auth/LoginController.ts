import {Auth, Controller, RequestContext} from "katal";
import {UserModel} from "../../models";
import bcrypt from "bcryptjs";
import app from "../../index";
import * as yup from "yup";

const loginSchema = yup.object({
    email: yup.string().email().required(),
    password: yup.string().min(6).required(),
});

export class LoginController extends Controller {
    async handle(context: RequestContext) {
        try {
            const {email, password} = await loginSchema.validate(context.body, {abortEarly: false});
            // Find user by email
            const user = await UserModel.findUnique({where: {email: email.toLowerCase()}});
            if (!user) {
                return this.error("Invalid email or password", 401);
            }
            // Check password
            const isPasswordValid = await bcrypt.compare(password, user.password);
            if (!isPasswordValid) {
                return this.error("Invalid email or password", 401);
            }
            // Generate JWT token
            const auth = app.resolve<Auth>("auth");
            const token = await auth.generateToken(user);
            // Prepare response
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
            return this.success({user: userResponse, message: "Login successful"});
        } catch (err: any) {
            if (err instanceof yup.ValidationError) {
                return this.validationError(err.errors);
            }
            return this.error(err.message || "Login failed", 500);
        }
    }
}