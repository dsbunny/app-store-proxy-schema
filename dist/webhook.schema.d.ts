import * as z from "zod";
export declare const AppStoreProxyWebhookClassSchema: z.ZodEnum<{
    app: "app";
}>;
export type AppStoreProxyWebhookClass = z.infer<typeof AppStoreProxyWebhookClassSchema>;
export declare const AppStoreProxyWebhookTypeSchema: z.ZodEnum<{
    new: "new";
    change: "change";
}>;
export type AppStoreProxyWebhookType = z.infer<typeof AppStoreProxyWebhookTypeSchema>;
export declare const AppStoreProxyWebhookRequestSchema: z.ZodObject<{
    tenant_id: z.ZodUUID;
    ref_id: z.ZodUUID;
    trace_id: z.ZodOptional<z.ZodString>;
    "@type": z.ZodLiteral<"AppStoreProxyWebhookRequest">;
    class: z.ZodEnum<{
        app: "app";
    }>;
    type: z.ZodEnum<{
        new: "new";
        change: "change";
    }>;
}, z.core.$strip>;
export declare const AppStoreProxyWebhookProgressSchema: z.ZodObject<{
    "@type": z.ZodLiteral<"AppStoreProxyWebhookProgress">;
}, z.core.$strip>;
export type AppStoreProxyWebhookProgress = z.infer<typeof AppStoreProxyWebhookProgressSchema>;
export declare const AppStoreProxyWebhookResponseSchema: z.ZodObject<{
    "@type": z.ZodLiteral<"AppStoreProxyWebhookResponse">;
}, z.core.$strip>;
export type AppStoreProxyWebhookResponse = z.infer<typeof AppStoreProxyWebhookResponseSchema>;
//# sourceMappingURL=webhook.schema.d.ts.map