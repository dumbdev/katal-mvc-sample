import {Auth, Controller, RequestContext, User} from "katal";
import {UserModel} from "../../models";
import app from "../../index";

export abstract class BaseAuthController extends Controller {
    protected user: User | null = null;

    protected override async beforeHandle(): Promise<Response | null> {
        // Get user from this.context (set by the framework)
        const auth = app.resolve<Auth>("auth");
        const token = await auth.authenticate(this.context.request);
        if (!token) {
            return this.error('Unauthorized', 401);
        }
        const userId = token?.id;
        if (!userId) {
            return this.error('Unauthorized', 401);
        }
        this.user = await UserModel.findUnique({where: {id: userId.toString()}});
        return null;
    }
}


