import { HttpCode, JsonController, Get } from 'routing-controllers';

@JsonController('/health')
export class HealthController {
    /**
     * @swagger
     * /health:
     *   get:
     *     description: Return server health
     *     responses:
     *       200:
     *         description: Returns OK
     */
    @HttpCode(200)
    @Get('/')
    get() {
        return 'OK';
    }
}
