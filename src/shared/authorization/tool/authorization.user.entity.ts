import { UserRole } from './authorization.user.role.js';

export class User {
    name: string;
    roles: UserRole[];
    email: string;

    constructor(properties: { name: string; roles: UserRole[]; email: string }) {
        this.name = properties.name;
        this.roles = properties.roles;
        this.email = properties.email;
    }
}
