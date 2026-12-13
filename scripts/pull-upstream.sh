#!/bin/bash
# This script pulls the latest changes from the upstream repository's main branch
# and merges them into the current branch.

set -e

UPSTREAM_REPO_PATH="../melanie/packages/app-store-proxy-schema"
APP_SCHEMA_COMMIT=$(cd ../app-schema && git rev-parse --short HEAD)
APP_STORE_SCHEMA_COMMIT=$(cd ../app-store-schema && git rev-parse --short HEAD)
ERROR_SCHEMA_COMMIT=$(cd ../error-schema && git rev-parse --short HEAD)
WEBHOOK_SCHEMA_COMMIT=$(cd ../webhook-schema && git rev-parse --short HEAD)
ZOD_REGISTRY_COMMIT=$(cd ../zod-registry && git rev-parse --short HEAD)

rsync -av --delete "$UPSTREAM_REPO_PATH/src/." "src/."
rsync -av --delete \
	"$UPSTREAM_REPO_PATH/CHANGELOG.md" \
	"$UPSTREAM_REPO_PATH/LICENSE" \
	"$UPSTREAM_REPO_PATH/package.json" \
	"$UPSTREAM_REPO_PATH/README.md" \
	"$UPSTREAM_REPO_PATH/tsconfig.json" \
	"."

jq \
	--tab \
	--arg app_commit "$APP_SCHEMA_COMMIT" \
	--arg app_store_commit "$APP_STORE_SCHEMA_COMMIT" \
	--arg error_commit "$ERROR_SCHEMA_COMMIT" \
	--arg webhook_commit "$WEBHOOK_SCHEMA_COMMIT" \
	--arg registry_commit "$ZOD_REGISTRY_COMMIT" \
	'
	.peerDependencies["@dsbunny/app-schema"]	= "github:dsbunny/app-schema"				|
	.peerDependencies["@dsbunny/app-store-schema"]	= "github:dsbunny/app-store-schema"			|
	.peerDependencies["@dsbunny/error-schema"]	= "github:dsbunny/error-schema"				|
	.peerDependencies["@dsbunny/webhook-schema"]	= "github:dsbunny/webhook-schema"			|
	.peerDependencies["@dsbunny/zod-registry"]	= "github:dsbunny/zod-registry"				|
	.devDependencies["@dsbunny/app-schema"] 	= ("github:dsbunny/app-schema#" + $app_commit)		|
	.devDependencies["@dsbunny/app-store-schema"] 	= ("github:dsbunny/app-store-schema#" + $app_store_commit)	|
	.devDependencies["@dsbunny/error-schema"]	= ("github:dsbunny/error-schema#" + $error_commit)	|
	.devDependencies["@dsbunny/webhook-schema"]	= ("github:dsbunny/webhook-schema#" + $webhook_commit)	|
	.devDependencies["@dsbunny/zod-registry"]	= ("github:dsbunny/zod-registry#" + $registry_commit)
	' package.json | sponge package.json

jq '.devDependencies | with_entries(select(.key | test("^@dsbunny/.*-schema$")))' package.json

