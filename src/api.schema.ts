// vim: tabstop=8 softtabstop=0 noexpandtab shiftwidth=8 nosmarttab
//
// Query and path parameters together with schema fields all follow snake_case
// convention for consistency with the API design.
//
// Schema and type names follow PascalCase convention for consistency with the
// API design.

import * as z from "zod";
import { ErrorResponseSchema } from "@dsbunny/error-schema";
import { dsbunnyRegistry } from "@dsbunny/zod-registry";
import {
	AppIdSchema, AppManifestSchema, AppVersionSchema, ArchiveFilePathSchema, InstalledAppSchema,
	LicensedFileUrlSchema, LicenseClaimsSchema, LicenseTicketSchema,
} from "./app.schema.js";

export const AppIdParamsSchema = z.object({
	app_id: AppIdSchema,
}).register(dsbunnyRegistry, { id: "AppStoreProxyAppIdParamsSchema", description: "App path parameters" });
export type AppIdParams = z.infer<typeof AppIdParamsSchema>;

export const AppVersionParamsSchema = AppIdParamsSchema.extend({
	version: AppVersionSchema,
}).register(dsbunnyRegistry, { id: "AppStoreProxyAppVersionParamsSchema", description: "App version path parameters" });
export type AppVersionParams = z.infer<typeof AppVersionParamsSchema>;

export const TransferIdParamsSchema = z.object({
	transfer_id: z.uuid(),
}).register(dsbunnyRegistry, { id: "AppStoreProxyTransferIdParamsSchema", description: "Tenant-scoped transfer path parameters" });
export type TransferIdParams = z.infer<typeof TransferIdParamsSchema>;

export const GetAppManifestQuerySchema = z.object({
	version: AppVersionSchema,
}).register(dsbunnyRegistry, { id: "AppStoreProxyGetAppManifestQuerySchema", description: "Requested app version" });
export type GetAppManifestQuery = z.infer<typeof GetAppManifestQuerySchema>;

const commaSeparatedStrings = z.codec(
	z.union([z.string(), z.array(z.string())]),
	z.array(z.string()),
	{
		decode: value => (Array.isArray(value) ? value : [value])
			.flatMap(item => item.split(',').map(part => part.trim()).filter(Boolean)),
		encode: value => value,
	},
);

export const ListAppsQuerySchema = z.object({
	sort_by: z.string().optional(),
	sort_dir: z.string().optional(),
	max_results: z.string().optional(),
	next_token: z.string().optional(),
	q: z.string().optional(),
	app_id: commaSeparatedStrings.optional(),
	tags: commaSeparatedStrings.optional(),
}).register(dsbunnyRegistry, { id: "AppStoreProxyListAppsQuerySchema", description: "List installed apps query" });
export type ListAppsQuery = z.infer<typeof ListAppsQuerySchema>;

export const GetAppSuggestionsQuerySchema = z.object({
	q: z.string().optional(),
}).register(dsbunnyRegistry, { id: "AppStoreProxyGetAppSuggestionsQuerySchema", description: "App name suggestion query" });
export type GetAppSuggestionsQuery = z.infer<typeof GetAppSuggestionsQuerySchema>;

export const StoreDownloadAuditBodySchema = z.object({
	"@type": z.literal("StoreDownloadAuditBody"),
	attempt_id: z.uuid(),
	worker_id: z.string().min(1),
	event: z.enum(["started", "success", "failure"]),
	app_id: AppIdSchema,
	version: AppVersionSchema,
}).register(dsbunnyRegistry, { id: "AppStoreProxyStoreDownloadAuditBodySchema", description: "Authenticated worker store-download audit event" });
export type StoreDownloadAuditBody = z.infer<typeof StoreDownloadAuditBodySchema>;

export const StoreDownloadAuditResponseSchema = z.object({
	"@type": z.literal("StoreDownloadAuditResponse"),
}).register(dsbunnyRegistry, { id: "AppStoreProxyStoreDownloadAuditResponseSchema", description: "Store-download audit event recorded" });

export const InstallTicketBodySchema = z.object({
	"@type": z.literal("InstallTicketBody"),
	ticket: LicenseTicketSchema,
	should_download_from_store: z.boolean(),
}).register(dsbunnyRegistry, { id: "AppStoreProxyInstallTicketBodySchema", description: "Install using a license ticket and selected archive source" });
export type InstallTicketBody = z.infer<typeof InstallTicketBodySchema>;

export const InstallBodySchema = InstallTicketBodySchema;
export type InstallBody = z.infer<typeof InstallBodySchema>;

export const MultipartCallbackQuerySchema = z.object({ token: z.string().min(1).max(8192) });
export const MultipartCreateInputSchema = z.strictObject({});
export const MultipartPartInputSchema = z.strictObject({ part_number: z.number().int().min(1).max(10000) });
export const MultipartCompleteInputSchema = z.strictObject({
	parts: z.array(z.strictObject({ part_number: z.number().int().min(1).max(10000), etag: z.string().min(1).max(255) })).min(1).max(10000),
}).refine(value => value.parts.every((part, index) => index === 0 || part.part_number > value.parts[index - 1].part_number));
export const MultipartCallbacksResponseSchema = z.object({
	'@type': z.literal('MultipartCallbacksResponse'),
	upload_part_url: z.url({ protocol: /^https?$/ }),
	complete_multipart_upload_url: z.url({ protocol: /^https?$/ }),
	abort_multipart_upload_url: z.url({ protocol: /^https?$/ }),
});
export const MultipartPartResponseSchema = z.object({ '@type': z.literal('MultipartPartResponse'), url: z.url({ protocol: /^https?$/ }) });
export const MultipartCompleteResponseSchema = z.object({
	'@type': z.literal('MultipartCompleteResponse'), etag: z.string().min(1), version_id: z.string().optional(),
});
export const MultipartAbortResponseSchema = z.object({ '@type': z.literal('MultipartAbortResponse') });
export const FinalizeUploadBodySchema = z.object({ '@type': z.literal('FinalizeUploadBody') });
export const FinalizeUploadResponseSchema = z.object({ '@type': z.literal('FinalizeUploadResponse'), transfer_id: z.uuid() });

export const AppInstallStatusSchema = z.enum(["pending", "installing", "installed", "failed"]);
export type AppInstallStatus = z.infer<typeof AppInstallStatusSchema>;

export const InstallResponseSchema = z.object({
	"@type": z.literal("InstallResponse"),
	transfer_id: z.uuid(),
	put_object_url: z.url({ protocol: /^https?$/ }).optional(),
	create_multipart_upload_url: z.url({ protocol: /^https?$/ }).optional(),
	finalize_upload_url: z.url({ protocol: /^https?$/ }).optional(),
	upload_expires_at: z.iso.datetime().optional(),
}).refine(value => {
	const uploadFields = [value.put_object_url, value.create_multipart_upload_url, value.finalize_upload_url, value.upload_expires_at];
	return uploadFields.every(Boolean) || uploadFields.every(field => field === undefined);
}).register(dsbunnyRegistry, { id: "AppStoreProxyInstallResponseSchema", description: "Accepted installation transfer" });
export type InstallResponse = z.infer<typeof InstallResponseSchema>;

export const GetTransferResponseSchema = z.object({
	"@type": z.literal("GetTransferResponse"),
	transfer_id: z.uuid(),
	status: z.enum(["pending", "in_progress", "complete", "failed"]),
	app_id: AppIdSchema.nullable(),
	version: AppVersionSchema.nullable(),
}).register(dsbunnyRegistry, { id: "AppStoreProxyGetTransferResponseSchema", description: "Tenant-scoped installation transfer status; complete means the app version is installed" });
export type GetTransferResponse = z.infer<typeof GetTransferResponseSchema>;

export const ListAppsResponseSchema = z.object({
	"@type": z.literal("ListAppsResponse"),
	apps: z.array(InstalledAppSchema),
	next_token: z.string().nullable(),
}).register(dsbunnyRegistry, { id: "AppStoreProxyListAppsResponseSchema", description: "Installed apps and their versions" });
export type ListAppsResponse = z.infer<typeof ListAppsResponseSchema>;

export const ListAppVersionsResponseSchema = z.object({
	"@type": z.literal("ListAppVersionsResponse"),
	app_id: AppIdSchema,
	versions: z.array(AppVersionSchema),
}).register(dsbunnyRegistry, { id: "AppStoreProxyListAppVersionsResponseSchema", description: "Installed versions for an app" });
export type ListAppVersionsResponse = z.infer<typeof ListAppVersionsResponseSchema>;

export const GetAppResponseSchema = z.object({
	"@type": z.literal("GetAppResponse"),
	app: InstalledAppSchema,
	versions: z.array(z.object({
		version: AppVersionSchema,
		status: AppInstallStatusSchema,
		licenses: z.array(LicenseClaimsSchema),
	})),
}).register(dsbunnyRegistry, { id: "AppStoreProxyGetAppResponseSchema", description: "App versions, installation status, and verified license claims" });
export type GetAppResponse = z.infer<typeof GetAppResponseSchema>;

export const GetAppManifestResponseSchema = z.object({
	"@type": z.literal("GetAppManifestResponse"),
	manifest: AppManifestSchema,
}).register(dsbunnyRegistry, { id: "AppStoreProxyGetAppManifestResponseSchema", description: "App version file manifest" });
export type GetAppManifestResponse = z.infer<typeof GetAppManifestResponseSchema>;

export const GetAppSuggestionsResponseSchema = z.object({
	"@type": z.literal("GetAppSuggestionsResponse"),
	c: z.string(),
	s: z.array(z.string()),
}).register(dsbunnyRegistry, { id: "AppStoreProxyGetAppSuggestionsResponseSchema", description: "App name completion and suggestions" });
export type GetAppSuggestionsResponse = z.infer<typeof GetAppSuggestionsResponseSchema>;

export const ConsumeLicenseBodySchema = z.object({
	"@type": z.literal("ConsumeLicenseBody"),
	app_id: AppIdSchema,
	version: AppVersionSchema,
	files: z.array(ArchiveFilePathSchema).min(1),
	canvas_id: z.string().min(1).optional(),
	cms_lease_id: z.uuid().optional(),
	duration_seconds: z.int().positive().optional()
		.describe("Requested production URL lifetime in seconds; required if any requested file is not CMS-exempt."),
}).register(dsbunnyRegistry, { id: "AppStoreProxyConsumeLicenseBodySchema", description: "Request file access and, if needed, a concurrent seat" });
export type ConsumeLicenseBody = z.infer<typeof ConsumeLicenseBodySchema>;

export const CreateCmsLeaseBodySchema = z.object({
	"@type": z.literal("CreateCmsLeaseBody"),
}).register(dsbunnyRegistry, { id: "AppStoreProxyCreateCmsLeaseBodySchema", description: "Request a temporary CMS path exemption" });
export type CreateCmsLeaseBody = z.infer<typeof CreateCmsLeaseBodySchema>;

export const CreateCmsLeaseResponseSchema = z.object({
	"@type": z.literal("CreateCmsLeaseResponse"),
	lease_id: z.uuid(),
	expires_at: z.iso.datetime({ offset: true }),
}).register(dsbunnyRegistry, { id: "AppStoreProxyCreateCmsLeaseResponseSchema", description: "Temporary tenant-scoped CMS lease" });
export type CreateCmsLeaseResponse = z.infer<typeof CreateCmsLeaseResponseSchema>;

export const ConsumeLicenseResponseSchema = z.object({
	"@type": z.literal("ConsumeLicenseResponse"),
	lease_id: z.uuid().nullable(),
	files: z.array(LicensedFileUrlSchema).min(1),
}).register(dsbunnyRegistry, { id: "AppStoreProxyConsumeLicenseResponseSchema", description: "File URLs and lease ID, or null when every requested file is seat-exempt" });
export type ConsumeLicenseResponse = z.infer<typeof ConsumeLicenseResponseSchema>;

export const AppStoreProxyBodySchema = z.union([
	InstallTicketBodySchema,
	FinalizeUploadBodySchema,
	ConsumeLicenseBodySchema,
	CreateCmsLeaseBodySchema,
	StoreDownloadAuditBodySchema,
]).register(dsbunnyRegistry, { id: "AppStoreProxyBodySchema", description: "App store proxy request bodies" });
export type AppStoreProxyBody = z.infer<typeof AppStoreProxyBodySchema>;

export const AppStoreProxyResponseSchema = z.union([
	InstallResponseSchema,
	FinalizeUploadResponseSchema,
	MultipartCallbacksResponseSchema,
	MultipartPartResponseSchema,
	MultipartCompleteResponseSchema,
	MultipartAbortResponseSchema,
	GetTransferResponseSchema,
	ListAppsResponseSchema,
	ListAppVersionsResponseSchema,
	GetAppResponseSchema,
	GetAppManifestResponseSchema,
	GetAppSuggestionsResponseSchema,
	ConsumeLicenseResponseSchema,
	CreateCmsLeaseResponseSchema,
	StoreDownloadAuditResponseSchema,
	ErrorResponseSchema,
]).register(dsbunnyRegistry, { id: "AppStoreProxyResponseSchema", description: "App store proxy responses" });
export type AppStoreProxyResponse = z.infer<typeof AppStoreProxyResponseSchema>;
