import { User } from './authorization.user.entity.js';
import { UserRole } from './authorization.user.role.js';

export const isUserFindAuthorizationRole = (user: User, requiredRoles: UserRole[]): boolean => {
    const matchedRole = requiredRoles.find(requiredRole => user.roles.includes(requiredRole));
    return !!matchedRole;
};
