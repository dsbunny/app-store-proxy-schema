import * as z from "zod";
import { AppManifestSchema } from "@dsbunny/app-schema";
export { AppManifestSchema };
export type AppManifest = z.infer<typeof AppManifestSchema>;
export { LicenseClaimsSchema, JwtSchema, SignedLicenseSchema, LicenseTicketSchema, } from "@dsbunny/app-store-schema";
export type { LicenseClaims, Jwt, SignedLicense, LicenseTicket, } from "@dsbunny/app-store-schema";
export declare const AppIdSchema: z.ZodUUID;
export declare const AppVersionSchema: z.ZodString;
export declare const ArchiveFilePathSchema: z.ZodString;
export type ArchiveFilePath = z.infer<typeof ArchiveFilePathSchema>;
export declare const InstalledAppVersionSchema: z.ZodObject<{
    "@type": z.ZodLiteral<"InstalledAppVersion">;
    app_id: z.ZodUUID;
    version: z.ZodString;
}, z.core.$strip>;
export type InstalledAppVersion = z.infer<typeof InstalledAppVersionSchema>;
export declare const InstalledAppSchema: z.ZodObject<{
    "@type": z.ZodLiteral<"InstalledApp">;
    app_id: z.ZodUUID;
    name: z.ZodString;
    versions: z.ZodArray<z.ZodString>;
}, z.core.$strip>;
export type InstalledApp = z.infer<typeof InstalledAppSchema>;
export declare const LicensedFileUrlSchema: z.ZodObject<{
    "@type": z.ZodLiteral<"LicensedFileUrl">;
    path: z.ZodString;
    url: z.ZodURL;
    expires_at: z.ZodISODateTime;
}, z.core.$strip>;
export type LicensedFileUrl = z.infer<typeof LicensedFileUrlSchema>;
//# sourceMappingURL=app.schema.d.ts.map