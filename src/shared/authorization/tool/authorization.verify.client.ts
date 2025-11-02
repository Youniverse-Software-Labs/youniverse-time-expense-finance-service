/**
 * The Authorization Verify Client
 * ===============================
 *
 */
import { RoutingControllersError } from '#app/shared/error/plugins/routing-controllers/index.js';
import { AuthorizationError } from './authorization.error.js';
import { TAuthorizationClientProperties } from './authorization.types.js';
import { jwtDecode, JwtPayload } from 'jwt-decode';

class AuthorizationVerifyClient {
    constructor(private readonly properties: TAuthorizationClientProperties) {}

    verify(token: string): JwtPayload {
        const jwt = token.replace('Bearer ', '');
        const decoded = jwtDecode(jwt);

        if (!decoded.iss) throw new RoutingControllersError(AuthorizationError.INVALID_TOKEN);

        if (this.properties.azureIdentityIssuerUri !== decoded.iss)
            throw new RoutingControllersError(AuthorizationError.INVALID_TOKEN);

        const timestamp = (decoded.exp || 0) * 1000;

        if (Date.now() > timestamp) {
            throw new RoutingControllersError(AuthorizationError.EXPIRED_TOKEN);
        }

        return decoded;
    }
}

let authorizationVerifyClient: AuthorizationVerifyClient;

/**
 * Provide cached Authorization Verify client. Creates new if isn't cached.
 */
export function getAuthorizationVerifyClient(
    properties: TAuthorizationClientProperties,
): AuthorizationVerifyClient {
    if (!authorizationVerifyClient)
        authorizationVerifyClient = new AuthorizationVerifyClient(properties);
    return authorizationVerifyClient;
}
