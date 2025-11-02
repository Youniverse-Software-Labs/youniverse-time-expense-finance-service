import { UserDeserializationError } from './authorization.error.js';
import { User } from './authorization.user.entity.js';
import { UserRole } from './authorization.user.role.js';
import { ROLES_FIELD, NAME_FIELD, EMAIL_FIELD } from './authorization.constants.js';
import { RoutingControllersError } from '#app/shared/error/plugins/routing-controllers/index.js';

export class ActiveDirectoryUser {
    constructor(private readonly externalObject: unknown) {}

    deserialize(): User {
        if (!this.externalObject || typeof this.externalObject !== 'object')
            throw new RoutingControllersError(UserDeserializationError.INVALID_FORMAT);
        if (!(ROLES_FIELD in this.externalObject))
            throw new RoutingControllersError(UserDeserializationError.MISSING_ROLES);
        if (!(NAME_FIELD in this.externalObject))
            throw new RoutingControllersError(UserDeserializationError.MISSING_NAME);
        if (!(EMAIL_FIELD in this.externalObject))
            throw new RoutingControllersError(UserDeserializationError.MISSING_EMAIL);
        const name = this.externalObject[NAME_FIELD]?.toString();
        if (!name || typeof name !== 'string')
            throw new RoutingControllersError(UserDeserializationError.INVALID_NAME);
        const roles = this.externalObject[ROLES_FIELD] as UserRole[];
        if (!roles) throw new RoutingControllersError(UserDeserializationError.INVALID_ROLES);
        const email = this.externalObject[EMAIL_FIELD]?.toString();
        if (!email || typeof email !== 'string')
            throw new RoutingControllersError(UserDeserializationError.INVALID_EMAIL);

        return new User({
            name,
            roles,
            email,
        });
    }
}
