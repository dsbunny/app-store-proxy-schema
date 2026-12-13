# @dsbunny/app-store-proxy-schema

Zod contracts for the app store proxy API and webhooks. This package defines
contracts only; it does not implement the proxy, validate archive contents,
verify license signatures, enforce seats, issue URLs, or deliver webhooks.

The manifest is shared with `@dsbunny/app-schema`; license ticket schemas are
shared with `@dsbunny/app-store-schema`.

From the Melanie workspace:

```sh
pnpm --filter '@dsbunny/app-store-proxy-schema...' install
pnpm --filter @dsbunny/app-store-proxy-schema test
```

## Planned API

Schemas use snake_case field names. Responses
use `@type` discriminators; request discriminators
are optional. The shared `ErrorResponseSchema` is included in
`AppStoreProxyResponseSchema`.

| Endpoint | Request | Response |
| --- | --- | --- |
| `POST /api/v1/apps` | JSON `InstallTicketBody` with `should_download_from_store` | `InstallResponse` |
| `POST /api/v1/transfers/:transfer_id/finalize-upload` | `FinalizeUploadBody` | `FinalizeUploadResponse` |
| `GET /api/v1/apps` | | `ListAppsResponse` |
| `GET /api/v1/apps/:app_id/files` | `AppIdParams`, version query | `GetAppManifestResponse` |
| `POST /api/v1/licenses/consume` | `ConsumeLicenseBody` | `ConsumeLicenseResponse` |
| `POST /api/v1/licenses/cms-lease` | `CreateCmsLeaseBody` | `CreateCmsLeaseResponse` |

The ticket identifies the app. For direct uploads, the response includes
presigned PUT and multipart callback URLs plus an authenticated finalize URL.
Callback request payloads follow the transcoder multipart protocol. The
service verifies the ticket and archive; schema validation alone is insufficient.

Each consume returns one URL per requested archive-relative path. Pass a
tenant-scoped CMS `lease_id` as `cms_lease_id` to request exemptions for the
tenant's configured exact paths. `lease_id` in the consume response
is null only when all paths are CMS-whitelisted and consume no seat; mixed
requests require a lease and a positive `duration_seconds`. CMS-exempt URLs
are S3 presigned URLs; production URLs are signed by s3-front and capped by
license expiry. The service audits issuance, not downloads through those URLs.
Schema validation alone does not enforce these guarantees.

## Webhooks

`AppStoreProxyWebhookRequest` extends the shared webhook envelope. The service
supplies `tenant_id` and `ref_id`; the latter identifies the app. Supported
class/type pairs are `app/new` and `app/change`. The corresponding
progress and acknowledgement schemas follow `@dsbunny/webhook-schema`.
The implementation must define delivery, authentication, retries and audit
behavior; these contracts do not implement them.
