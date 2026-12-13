// vim: tabstop=8 softtabstop=0 noexpandtab shiftwidth=8 nosmarttab

import * as z from "zod";
import {
	WebhookProgressSchema,
	WebhookRequestSchema,
	WebhookResponseSchema,
} from "@dsbunny/webhook-schema";
import { dsbunnyRegistry } from "@dsbunny/zod-registry";

export const AppStoreProxyWebhookClassSchema = z.enum(["app"]).register(dsbunnyRegistry, {
	id: "AppStoreProxyWebhookClassSchema",
	description: "Proxy webhook event class",
});
export type AppStoreProxyWebhookClass = z.infer<typeof AppStoreProxyWebhookClassSchema>;

export const AppStoreProxyWebhookTypeSchema = z.enum(["new", "change"]).register(dsbunnyRegistry, {
	id: "AppStoreProxyWebhookTypeSchema",
	description: "Proxy webhook event type",
});
export type AppStoreProxyWebhookType = z.infer<typeof AppStoreProxyWebhookTypeSchema>;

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
export type AppStoreProxyWebhookProgress = z.infer<typeof AppStoreProxyWebhookProgressSchema>;

export const AppStoreProxyWebhookResponseSchema = WebhookResponseSchema.extend({
	"@type": z.literal("AppStoreProxyWebhookResponse")
		.describe('The type of the App Store Proxy webhook response'),
}).register(dsbunnyRegistry, {
	id: "AppStoreProxyWebhookResponseSchema",
	description: "Proxy webhook acknowledgement",
});
export type AppStoreProxyWebhookResponse = z.infer<typeof AppStoreProxyWebhookResponseSchema>;
