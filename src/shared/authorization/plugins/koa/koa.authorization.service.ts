import { Action } from 'routing-controllers/types/Action.js';
import {
    AUTHORIZATION_TOKEN_HEADER,
    TAuthorizationClientProperties,
    User,
    UserRole,
    getAuthorizationVerifyClient,
} from '../../tool/index.js';
import { ActiveDirectoryUser } from '../../tool/active-directory.user.entity.js';
import { isUserFindAuthorizationRole } from '../../tool/authorization.user.match-role.js';

export class KoaAuthorizationService {
    constructor(private readonly properties: TAuthorizationClientProperties) {}

    async authorizationChecker(action: Action, roles?: UserRole[]): Promise<boolean> {
        const user = await this.getUserFromToken(action);
        if (!user) return false;
        if (!roles) return !!user;
        return isUserFindAuthorizationRole(user, roles);
    }
    currentUserChecker(action: Action): Promise<User | undefined> {
        return this.getUserFromToken(action);
    }
    private async getUserFromToken(action: Action): Promise<User | undefined> {
        const token: string | null | undefined = action.request.headers[AUTHORIZATION_TOKEN_HEADER];
        if (!token || !token.startsWith('Bearer ')) {
            return undefined;
        }

        try {
            const authorizationClient = getAuthorizationVerifyClient(this.properties);

            const externalUser = authorizationClient.verify(token);

            const user = new ActiveDirectoryUser(externalUser).deserialize();

            return user;
        } catch {
            return undefined;
        }
    }
}
