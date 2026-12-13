// vim: tabstop=8 softtabstop=0 noexpandtab shiftwidth=8 nosmarttab

import * as z from "zod";
import { AppManifestSchema } from "@dsbunny/app-schema";
import { dsbunnyRegistry } from "@dsbunny/zod-registry";

export { AppManifestSchema };
export type AppManifest = z.infer<typeof AppManifestSchema>;
export {
	LicenseClaimsSchema, JwtSchema, SignedLicenseSchema, LicenseTicketSchema,
} from "@dsbunny/app-store-schema";
export type {
	LicenseClaims, Jwt, SignedLicense, LicenseTicket,
} from "@dsbunny/app-store-schema";

export const AppIdSchema = z.uuid();
export const AppVersionSchema = z.string().regex(/^\d+\.\d+\.\d+(-[0-9A-Za-z-.]+)?$/);
export const ArchiveFilePathSchema = z.string().regex(/^(?!\/)(?![A-Za-z]:)(?!.*\\)(?!.*(?:^|\/)\.{1,2}(?:\/|$))(?!.*\/\/)(?!.*\/$)[^\u0000]+$/);
export type ArchiveFilePath = z.infer<typeof ArchiveFilePathSchema>;

export const InstalledAppVersionSchema = z.object({
	"@type": z.literal("InstalledAppVersion"),
	app_id: AppIdSchema,
	version: AppVersionSchema,
}).register(dsbunnyRegistry, {
	id: "AppStoreProxyInstalledAppVersionSchema",
	description: "An installed app version",
});
export type InstalledAppVersion = z.infer<typeof InstalledAppVersionSchema>;

export const InstalledAppSchema = z.object({
	"@type": z.literal("InstalledApp"),
	app_id: AppIdSchema,
	name: z.string().min(1),
	versions: z.array(AppVersionSchema),
}).register(dsbunnyRegistry, {
	id: "AppStoreProxyInstalledAppSchema",
	description: "An installed app and its versions",
});
export type InstalledApp = z.infer<typeof InstalledAppSchema>;

export const LicensedFileUrlSchema = z.object({
	"@type": z.literal("LicensedFileUrl"),
	path: ArchiveFilePathSchema,
	url: z.url({ protocol: /^https?$/ }),
	expires_at: z.iso.datetime({ offset: true }),
}).register(dsbunnyRegistry, {
	id: "AppStoreProxyLicensedFileUrlSchema",
	description: "Licensed file URL and its archive-relative path",
});
export type LicensedFileUrl = z.infer<typeof LicensedFileUrlSchema>;
