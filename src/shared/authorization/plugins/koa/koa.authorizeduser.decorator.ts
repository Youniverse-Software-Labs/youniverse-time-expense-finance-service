import { UserRole } from '../../tool/index.js';
import { Authorized } from 'routing-controllers';

export const AuthorizedUser = (roles?: UserRole[]) => Authorized(roles);
export type AuthorizedUser = typeof AuthorizedUser;
