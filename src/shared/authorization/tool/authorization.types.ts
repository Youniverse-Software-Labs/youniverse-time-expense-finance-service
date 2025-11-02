import { User } from './authorization.user.entity.js';

export type TAuthorizationClientProperties = {
    azureIdentityIssuerUri: string;
    azureIsAuthorize: boolean;
};

export type TAuthorizationAlsContext = {
    /**
     * JWT Token containing the logged in Users credidentals
     */
    authorizationToken?: string | null;
};

export type TAuthorizationServerontext = {
    user?: User;
};
