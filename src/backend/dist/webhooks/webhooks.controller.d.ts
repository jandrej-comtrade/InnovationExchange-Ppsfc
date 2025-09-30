import { WebhooksService } from './webhooks.service';
export declare class WebhooksController {
    private readonly webhooksService;
    constructor(webhooksService: WebhooksService);
    handleOnfidoWebhook(payload: any): Promise<string>;
    handleDocuSignWebhook(payload: any): Promise<string>;
}
