import { HttpCode, JsonController, Get } from 'routing-controllers';
import { openapiSpecification } from './swagger.specification.js';
import { SWAGGER_JSON_ROUTE } from './swagger.constants.js';

@JsonController(SWAGGER_JSON_ROUTE)
export class SwaggerController {
    @HttpCode(200)
    @Get()
    retrieve(): unknown {
        return openapiSpecification();
    }
}
