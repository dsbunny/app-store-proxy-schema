// vim: tabstop=8 softtabstop=0 noexpandtab shiftwidth=8 nosmarttab
import * as z from "zod";
import { WebhookProgressSchema, WebhookRequestSchema, WebhookResponseSchema, } from "@dsbunny/webhook-schema";
import { dsbunnyRegistry } from "@dsbunny/zod-registry";
export const AppStoreProxyWebhookClassSchema = z.enum(["app"]).register(dsbunnyRegistry, {
    id: "AppStoreProxyWebhookClassSchema",
    description: "Proxy webhook event class",
});
export const AppStoreProxyWebhookTypeSchema = z.enum(["new", "change"]).register(dsbunnyRegistry, {
    id: "AppStoreProxyWebhookTypeSchema",
    description: "Proxy webhook event type",
});
export const AppStoreProxyWebhookRequestSchema = WebhookRequestSchema.extend({
    "@type": z.literal("AppStoreProxyWebhookRequest")
        .describe('The type of the App Store Proxy webhook request'),
    class: AppStoreProxyWebhookClassSchema,
    type: AppStoreProxyWebhookTypeSchema,
}).register(dsbunnyRegistry, {
    id: "AppStoreProxyWebhookRequestSchema",
    description: "Proxy webhook request",
});
export const AppStoreProxyWebhookProgressSchema = WebhookProgressSchema.extend({
    "@type": z.literal("AppStoreProxyWebhookProgress")
        .describe('The type of the App Store Proxy webhook progress'),
}).register(dsbunnyRegistry, {
    id: "AppStoreProxyWebhookProgressSchema",
    description: "Proxy webhook progress",
});
export const AppStoreProxyWebhookResponseSchema = WebhookResponseSchema.extend({
    "@type": z.literal("AppStoreProxyWebhookResponse")
        .describe('The type of the App Store Proxy webhook response'),
}).register(dsbunnyRegistry, {
    id: "AppStoreProxyWebhookResponseSchema",
    description: "Proxy webhook acknowledgement",
});
//# sourceMappingURL=webhook.schema.js.map