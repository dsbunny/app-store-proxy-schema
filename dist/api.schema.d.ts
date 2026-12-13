import * as z from "zod";
export declare const AppIdParamsSchema: z.ZodObject<{
    app_id: z.ZodUUID;
}, z.core.$strip>;
export type AppIdParams = z.infer<typeof AppIdParamsSchema>;
export declare const AppVersionParamsSchema: z.ZodObject<{
    app_id: z.ZodUUID;
    version: z.ZodString;
}, z.core.$strip>;
export type AppVersionParams = z.infer<typeof AppVersionParamsSchema>;
export declare const TransferIdParamsSchema: z.ZodObject<{
    transfer_id: z.ZodUUID;
}, z.core.$strip>;
export type TransferIdParams = z.infer<typeof TransferIdParamsSchema>;
export declare const GetAppManifestQuerySchema: z.ZodObject<{
    version: z.ZodString;
}, z.core.$strip>;
export type GetAppManifestQuery = z.infer<typeof GetAppManifestQuerySchema>;
export declare const ListAppsQuerySchema: z.ZodObject<{
    sort_by: z.ZodOptional<z.ZodString>;
    sort_dir: z.ZodOptional<z.ZodString>;
    max_results: z.ZodOptional<z.ZodString>;
    next_token: z.ZodOptional<z.ZodString>;
    q: z.ZodOptional<z.ZodString>;
    app_id: z.ZodOptional<z.ZodCodec<z.ZodUnion<readonly [z.ZodString, z.ZodArray<z.ZodString>]>, z.ZodArray<z.ZodString>>>;
    tags: z.ZodOptional<z.ZodCodec<z.ZodUnion<readonly [z.ZodString, z.ZodArray<z.ZodString>]>, z.ZodArray<z.ZodString>>>;
}, z.core.$strip>;
export type ListAppsQuery = z.infer<typeof ListAppsQuerySchema>;
export declare const GetAppSuggestionsQuerySchema: z.ZodObject<{
    q: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
export type GetAppSuggestionsQuery = z.infer<typeof GetAppSuggestionsQuerySchema>;
export declare const StoreDownloadAuditBodySchema: z.ZodObject<{
    "@type": z.ZodLiteral<"StoreDownloadAuditBody">;
    attempt_id: z.ZodUUID;
    worker_id: z.ZodString;
    event: z.ZodEnum<{
        success: "success";
        started: "started";
        failure: "failure";
    }>;
    app_id: z.ZodUUID;
    version: z.ZodString;
}, z.core.$strip>;
export type StoreDownloadAuditBody = z.infer<typeof StoreDownloadAuditBodySchema>;
export declare const StoreDownloadAuditResponseSchema: z.ZodObject<{
    "@type": z.ZodLiteral<"StoreDownloadAuditResponse">;
}, z.core.$strip>;
export declare const InstallTicketBodySchema: z.ZodObject<{
    "@type": z.ZodLiteral<"InstallTicketBody">;
    ticket: z.ZodUnion<readonly [z.ZodString, z.ZodObject<{
        "@type": z.ZodLiteral<"Jwt">;
        jwt: z.ZodString;
    }, z.core.$strip>, z.ZodObject<{
        app_id: z.ZodUUID;
        version: z.ZodString;
        expires_at: z.ZodISODateTime;
        max_concurrent: z.ZodNumber;
        issued_at: z.ZodISODateTime;
        issuer: z.ZodEnum<{
            store: "store";
            proxy: "proxy";
        }>;
        "@type": z.ZodLiteral<"SignedLicense">;
        signature: z.ZodString;
    }, z.core.$strip>]>;
    should_download_from_store: z.ZodBoolean;
}, z.core.$strip>;
export type InstallTicketBody = z.infer<typeof InstallTicketBodySchema>;
export declare const InstallBodySchema: z.ZodObject<{
    "@type": z.ZodLiteral<"InstallTicketBody">;
    ticket: z.ZodUnion<readonly [z.ZodString, z.ZodObject<{
        "@type": z.ZodLiteral<"Jwt">;
        jwt: z.ZodString;
    }, z.core.$strip>, z.ZodObject<{
        app_id: z.ZodUUID;
        version: z.ZodString;
        expires_at: z.ZodISODateTime;
        max_concurrent: z.ZodNumber;
        issued_at: z.ZodISODateTime;
        issuer: z.ZodEnum<{
            store: "store";
            proxy: "proxy";
        }>;
        "@type": z.ZodLiteral<"SignedLicense">;
        signature: z.ZodString;
    }, z.core.$strip>]>;
    should_download_from_store: z.ZodBoolean;
}, z.core.$strip>;
export type InstallBody = z.infer<typeof InstallBodySchema>;
export declare const MultipartCallbackQuerySchema: z.ZodObject<{
    token: z.ZodString;
}, z.core.$strip>;
export declare const MultipartCreateInputSchema: z.ZodObject<{}, z.core.$strict>;
export declare const MultipartPartInputSchema: z.ZodObject<{
    part_number: z.ZodNumber;
}, z.core.$strict>;
export declare const MultipartCompleteInputSchema: z.ZodObject<{
    parts: z.ZodArray<z.ZodObject<{
        part_number: z.ZodNumber;
        etag: z.ZodString;
    }, z.core.$strict>>;
}, z.core.$strict>;
export declare const MultipartCallbacksResponseSchema: z.ZodObject<{
    '@type': z.ZodLiteral<"MultipartCallbacksResponse">;
    upload_part_url: z.ZodURL;
    complete_multipart_upload_url: z.ZodURL;
    abort_multipart_upload_url: z.ZodURL;
}, z.core.$strip>;
export declare const MultipartPartResponseSchema: z.ZodObject<{
    '@type': z.ZodLiteral<"MultipartPartResponse">;
    url: z.ZodURL;
}, z.core.$strip>;
export declare const MultipartCompleteResponseSchema: z.ZodObject<{
    '@type': z.ZodLiteral<"MultipartCompleteResponse">;
    etag: z.ZodString;
    version_id: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
export declare const MultipartAbortResponseSchema: z.ZodObject<{
    '@type': z.ZodLiteral<"MultipartAbortResponse">;
}, z.core.$strip>;
export declare const FinalizeUploadBodySchema: z.ZodObject<{
    '@type': z.ZodLiteral<"FinalizeUploadBody">;
}, z.core.$strip>;
export declare const FinalizeUploadResponseSchema: z.ZodObject<{
    '@type': z.ZodLiteral<"FinalizeUploadResponse">;
    transfer_id: z.ZodUUID;
}, z.core.$strip>;
export declare const AppInstallStatusSchema: z.ZodEnum<{
    pending: "pending";
    installing: "installing";
    installed: "installed";
    failed: "failed";
}>;
export type AppInstallStatus = z.infer<typeof AppInstallStatusSchema>;
export declare const InstallResponseSchema: z.ZodObject<{
    "@type": z.ZodLiteral<"InstallResponse">;
    transfer_id: z.ZodUUID;
    put_object_url: z.ZodOptional<z.ZodURL>;
    create_multipart_upload_url: z.ZodOptional<z.ZodURL>;
    finalize_upload_url: z.ZodOptional<z.ZodURL>;
    upload_expires_at: z.ZodOptional<z.ZodISODateTime>;
}, z.core.$strip>;
export type InstallResponse = z.infer<typeof InstallResponseSchema>;
export declare const GetTransferResponseSchema: z.ZodObject<{
    "@type": z.ZodLiteral<"GetTransferResponse">;
    transfer_id: z.ZodUUID;
    status: z.ZodEnum<{
        pending: "pending";
        failed: "failed";
        in_progress: "in_progress";
        complete: "complete";
    }>;
    app_id: z.ZodNullable<z.ZodUUID>;
    version: z.ZodNullable<z.ZodString>;
}, z.core.$strip>;
export type GetTransferResponse = z.infer<typeof GetTransferResponseSchema>;
export declare const ListAppsResponseSchema: z.ZodObject<{
    "@type": z.ZodLiteral<"ListAppsResponse">;
    apps: z.ZodArray<z.ZodObject<{
        "@type": z.ZodLiteral<"InstalledApp">;
        app_id: z.ZodUUID;
        name: z.ZodString;
        versions: z.ZodArray<z.ZodString>;
    }, z.core.$strip>>;
    next_token: z.ZodNullable<z.ZodString>;
}, z.core.$strip>;
export type ListAppsResponse = z.infer<typeof ListAppsResponseSchema>;
export declare const ListAppVersionsResponseSchema: z.ZodObject<{
    "@type": z.ZodLiteral<"ListAppVersionsResponse">;
    app_id: z.ZodUUID;
    versions: z.ZodArray<z.ZodString>;
}, z.core.$strip>;
export type ListAppVersionsResponse = z.infer<typeof ListAppVersionsResponseSchema>;
export declare const GetAppResponseSchema: z.ZodObject<{
    "@type": z.ZodLiteral<"GetAppResponse">;
    app: z.ZodObject<{
        "@type": z.ZodLiteral<"InstalledApp">;
        app_id: z.ZodUUID;
        name: z.ZodString;
        versions: z.ZodArray<z.ZodString>;
    }, z.core.$strip>;
    versions: z.ZodArray<z.ZodObject<{
        version: z.ZodString;
        status: z.ZodEnum<{
            pending: "pending";
            installing: "installing";
            installed: "installed";
            failed: "failed";
        }>;
        licenses: z.ZodArray<z.ZodObject<{
            "@type": z.ZodLiteral<"LicenseClaims">;
            app_id: z.ZodUUID;
            version: z.ZodString;
            expires_at: z.ZodISODateTime;
            max_concurrent: z.ZodNumber;
            issued_at: z.ZodISODateTime;
            issuer: z.ZodEnum<{
                store: "store";
                proxy: "proxy";
            }>;
        }, z.core.$strip>>;
    }, z.core.$strip>>;
}, z.core.$strip>;
export type GetAppResponse = z.infer<typeof GetAppResponseSchema>;
export declare const GetAppManifestResponseSchema: z.ZodObject<{
    "@type": z.ZodLiteral<"GetAppManifestResponse">;
    manifest: z.ZodObject<{
        '@type': z.ZodOptional<z.ZodLiteral<"AppManifest">>;
        name: z.ZodString;
        description: z.ZodString;
        version: z.ZodString;
        author: z.ZodString;
        license: z.ZodString;
        files: z.ZodRecord<z.ZodString, z.ZodObject<{
            "@type": z.ZodOptional<z.ZodLiteral<"AppFile">>;
            path: z.ZodString;
            sha256: z.ZodString;
            size: z.ZodNumber;
            mime: z.ZodOptional<z.ZodString>;
        }, z.core.$loose>>;
        resolutions: z.ZodOptional<z.ZodArray<z.ZodObject<{
            "@type": z.ZodOptional<z.ZodLiteral<"AppResolution">>;
            width: z.ZodNumber;
            height: z.ZodNumber;
        }, z.core.$loose>>>;
        entry: z.ZodOptional<z.ZodObject<{
            web: z.ZodOptional<z.ZodString>;
            webgl: z.ZodOptional<z.ZodString>;
            luna: z.ZodOptional<z.ZodString>;
        }, z.core.$loose>>;
        config: z.ZodOptional<z.ZodObject<{
            schema: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
            ui: z.ZodOptional<z.ZodString>;
            metadata: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
        }, z.core.$loose>>;
        preview: z.ZodOptional<z.ZodObject<{
            configPreview: z.ZodOptional<z.ZodString>;
            contentPreview: z.ZodOptional<z.ZodString>;
            posterHints: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
        }, z.core.$loose>>;
        showModal: z.ZodOptional<z.ZodString>;
        LunaApp: z.ZodOptional<z.ZodString>;
        WebApp: z.ZodOptional<z.ZodString>;
        WebGLApp: z.ZodOptional<z.ZodString>;
    }, z.core.$strict>;
}, z.core.$strip>;
export type GetAppManifestResponse = z.infer<typeof GetAppManifestResponseSchema>;
export declare const GetAppSuggestionsResponseSchema: z.ZodObject<{
    "@type": z.ZodLiteral<"GetAppSuggestionsResponse">;
    c: z.ZodString;
    s: z.ZodArray<z.ZodString>;
}, z.core.$strip>;
export type GetAppSuggestionsResponse = z.infer<typeof GetAppSuggestionsResponseSchema>;
export declare const ConsumeLicenseBodySchema: z.ZodObject<{
    "@type": z.ZodLiteral<"ConsumeLicenseBody">;
    app_id: z.ZodUUID;
    version: z.ZodString;
    files: z.ZodArray<z.ZodString>;
    canvas_id: z.ZodOptional<z.ZodString>;
    cms_lease_id: z.ZodOptional<z.ZodUUID>;
    duration_seconds: z.ZodOptional<z.ZodInt>;
}, z.core.$strip>;
export type ConsumeLicenseBody = z.infer<typeof ConsumeLicenseBodySchema>;
export declare const CreateCmsLeaseBodySchema: z.ZodObject<{
    "@type": z.ZodLiteral<"CreateCmsLeaseBody">;
}, z.core.$strip>;
export type CreateCmsLeaseBody = z.infer<typeof CreateCmsLeaseBodySchema>;
export declare const CreateCmsLeaseResponseSchema: z.ZodObject<{
    "@type": z.ZodLiteral<"CreateCmsLeaseResponse">;
    lease_id: z.ZodUUID;
    expires_at: z.ZodISODateTime;
}, z.core.$strip>;
export type CreateCmsLeaseResponse = z.infer<typeof CreateCmsLeaseResponseSchema>;
export declare const ConsumeLicenseResponseSchema: z.ZodObject<{
    "@type": z.ZodLiteral<"ConsumeLicenseResponse">;
    lease_id: z.ZodNullable<z.ZodUUID>;
    files: z.ZodArray<z.ZodObject<{
        "@type": z.ZodLiteral<"LicensedFileUrl">;
        path: z.ZodString;
        url: z.ZodURL;
        expires_at: z.ZodISODateTime;
    }, z.core.$strip>>;
}, z.core.$strip>;
export type ConsumeLicenseResponse = z.infer<typeof ConsumeLicenseResponseSchema>;
export declare const AppStoreProxyBodySchema: z.ZodUnion<readonly [z.ZodObject<{
    "@type": z.ZodLiteral<"InstallTicketBody">;
    ticket: z.ZodUnion<readonly [z.ZodString, z.ZodObject<{
        "@type": z.ZodLiteral<"Jwt">;
        jwt: z.ZodString;
    }, z.core.$strip>, z.ZodObject<{
        app_id: z.ZodUUID;
        version: z.ZodString;
        expires_at: z.ZodISODateTime;
        max_concurrent: z.ZodNumber;
        issued_at: z.ZodISODateTime;
        issuer: z.ZodEnum<{
            store: "store";
            proxy: "proxy";
        }>;
        "@type": z.ZodLiteral<"SignedLicense">;
        signature: z.ZodString;
    }, z.core.$strip>]>;
    should_download_from_store: z.ZodBoolean;
}, z.core.$strip>, z.ZodObject<{
    '@type': z.ZodLiteral<"FinalizeUploadBody">;
}, z.core.$strip>, z.ZodObject<{
    "@type": z.ZodLiteral<"ConsumeLicenseBody">;
    app_id: z.ZodUUID;
    version: z.ZodString;
    files: z.ZodArray<z.ZodString>;
    canvas_id: z.ZodOptional<z.ZodString>;
    cms_lease_id: z.ZodOptional<z.ZodUUID>;
    duration_seconds: z.ZodOptional<z.ZodInt>;
}, z.core.$strip>, z.ZodObject<{
    "@type": z.ZodLiteral<"CreateCmsLeaseBody">;
}, z.core.$strip>, z.ZodObject<{
    "@type": z.ZodLiteral<"StoreDownloadAuditBody">;
    attempt_id: z.ZodUUID;
    worker_id: z.ZodString;
    event: z.ZodEnum<{
        success: "success";
        started: "started";
        failure: "failure";
    }>;
    app_id: z.ZodUUID;
    version: z.ZodString;
}, z.core.$strip>]>;
export type AppStoreProxyBody = z.infer<typeof AppStoreProxyBodySchema>;
export declare const AppStoreProxyResponseSchema: z.ZodUnion<readonly [z.ZodObject<{
    "@type": z.ZodLiteral<"InstallResponse">;
    transfer_id: z.ZodUUID;
    put_object_url: z.ZodOptional<z.ZodURL>;
    create_multipart_upload_url: z.ZodOptional<z.ZodURL>;
    finalize_upload_url: z.ZodOptional<z.ZodURL>;
    upload_expires_at: z.ZodOptional<z.ZodISODateTime>;
}, z.core.$strip>, z.ZodObject<{
    '@type': z.ZodLiteral<"FinalizeUploadResponse">;
    transfer_id: z.ZodUUID;
}, z.core.$strip>, z.ZodObject<{
    '@type': z.ZodLiteral<"MultipartCallbacksResponse">;
    upload_part_url: z.ZodURL;
    complete_multipart_upload_url: z.ZodURL;
    abort_multipart_upload_url: z.ZodURL;
}, z.core.$strip>, z.ZodObject<{
    '@type': z.ZodLiteral<"MultipartPartResponse">;
    url: z.ZodURL;
}, z.core.$strip>, z.ZodObject<{
    '@type': z.ZodLiteral<"MultipartCompleteResponse">;
    etag: z.ZodString;
    version_id: z.ZodOptional<z.ZodString>;
}, z.core.$strip>, z.ZodObject<{
    '@type': z.ZodLiteral<"MultipartAbortResponse">;
}, z.core.$strip>, z.ZodObject<{
    "@type": z.ZodLiteral<"GetTransferResponse">;
    transfer_id: z.ZodUUID;
    status: z.ZodEnum<{
        pending: "pending";
        failed: "failed";
        in_progress: "in_progress";
        complete: "complete";
    }>;
    app_id: z.ZodNullable<z.ZodUUID>;
    version: z.ZodNullable<z.ZodString>;
}, z.core.$strip>, z.ZodObject<{
    "@type": z.ZodLiteral<"ListAppsResponse">;
    apps: z.ZodArray<z.ZodObject<{
        "@type": z.ZodLiteral<"InstalledApp">;
        app_id: z.ZodUUID;
        name: z.ZodString;
        versions: z.ZodArray<z.ZodString>;
    }, z.core.$strip>>;
    next_token: z.ZodNullable<z.ZodString>;
}, z.core.$strip>, z.ZodObject<{
    "@type": z.ZodLiteral<"ListAppVersionsResponse">;
    app_id: z.ZodUUID;
    versions: z.ZodArray<z.ZodString>;
}, z.core.$strip>, z.ZodObject<{
    "@type": z.ZodLiteral<"GetAppResponse">;
    app: z.ZodObject<{
        "@type": z.ZodLiteral<"InstalledApp">;
        app_id: z.ZodUUID;
        name: z.ZodString;
        versions: z.ZodArray<z.ZodString>;
    }, z.core.$strip>;
    versions: z.ZodArray<z.ZodObject<{
        version: z.ZodString;
        status: z.ZodEnum<{
            pending: "pending";
            installing: "installing";
            installed: "installed";
            failed: "failed";
        }>;
        licenses: z.ZodArray<z.ZodObject<{
            "@type": z.ZodLiteral<"LicenseClaims">;
            app_id: z.ZodUUID;
            version: z.ZodString;
            expires_at: z.ZodISODateTime;
            max_concurrent: z.ZodNumber;
            issued_at: z.ZodISODateTime;
            issuer: z.ZodEnum<{
                store: "store";
                proxy: "proxy";
            }>;
        }, z.core.$strip>>;
    }, z.core.$strip>>;
}, z.core.$strip>, z.ZodObject<{
    "@type": z.ZodLiteral<"GetAppManifestResponse">;
    manifest: z.ZodObject<{
        '@type': z.ZodOptional<z.ZodLiteral<"AppManifest">>;
        name: z.ZodString;
        description: z.ZodString;
        version: z.ZodString;
        author: z.ZodString;
        license: z.ZodString;
        files: z.ZodRecord<z.ZodString, z.ZodObject<{
            "@type": z.ZodOptional<z.ZodLiteral<"AppFile">>;
            path: z.ZodString;
            sha256: z.ZodString;
            size: z.ZodNumber;
            mime: z.ZodOptional<z.ZodString>;
        }, z.core.$loose>>;
        resolutions: z.ZodOptional<z.ZodArray<z.ZodObject<{
            "@type": z.ZodOptional<z.ZodLiteral<"AppResolution">>;
            width: z.ZodNumber;
            height: z.ZodNumber;
        }, z.core.$loose>>>;
        entry: z.ZodOptional<z.ZodObject<{
            web: z.ZodOptional<z.ZodString>;
            webgl: z.ZodOptional<z.ZodString>;
            luna: z.ZodOptional<z.ZodString>;
        }, z.core.$loose>>;
        config: z.ZodOptional<z.ZodObject<{
            schema: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
            ui: z.ZodOptional<z.ZodString>;
            metadata: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
        }, z.core.$loose>>;
        preview: z.ZodOptional<z.ZodObject<{
            configPreview: z.ZodOptional<z.ZodString>;
            contentPreview: z.ZodOptional<z.ZodString>;
            posterHints: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
        }, z.core.$loose>>;
        showModal: z.ZodOptional<z.ZodString>;
        LunaApp: z.ZodOptional<z.ZodString>;
        WebApp: z.ZodOptional<z.ZodString>;
        WebGLApp: z.ZodOptional<z.ZodString>;
    }, z.core.$strict>;
}, z.core.$strip>, z.ZodObject<{
    "@type": z.ZodLiteral<"GetAppSuggestionsResponse">;
    c: z.ZodString;
    s: z.ZodArray<z.ZodString>;
}, z.core.$strip>, z.ZodObject<{
    "@type": z.ZodLiteral<"ConsumeLicenseResponse">;
    lease_id: z.ZodNullable<z.ZodUUID>;
    files: z.ZodArray<z.ZodObject<{
        "@type": z.ZodLiteral<"LicensedFileUrl">;
        path: z.ZodString;
        url: z.ZodURL;
        expires_at: z.ZodISODateTime;
    }, z.core.$strip>>;
}, z.core.$strip>, z.ZodObject<{
    "@type": z.ZodLiteral<"CreateCmsLeaseResponse">;
    lease_id: z.ZodUUID;
    expires_at: z.ZodISODateTime;
}, z.core.$strip>, z.ZodObject<{
    "@type": z.ZodLiteral<"StoreDownloadAuditResponse">;
}, z.core.$strip>, z.ZodObject<{
    '@type': z.ZodLiteral<"ErrorResponse">;
    code: z.ZodString;
    message: z.ZodString;
    detail: z.ZodString;
    timestamp: z.ZodISODateTime;
}, z.core.$strip>]>;
export type AppStoreProxyResponse = z.infer<typeof AppStoreProxyResponseSchema>;
//# sourceMappingURL=api.schema.d.ts.map