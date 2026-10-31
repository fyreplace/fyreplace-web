import { defineEnvVars } from '@sveltejs/kit/env';

export const variables = defineEnvVars({
	PUBLIC_SENTRY_DSN: { public: true, schema: (value) => value || undefined },
	PUBLIC_SENTRY_ENVIRONMENT: { public: true, schema: (value) => value || undefined },
	PUBLIC_ANDROID_STORE_URL: { public: true, schema: (value) => value || undefined },
	PUBLIC_ANDROID_APP_ID: { public: true, schema: (value) => value || undefined },
	PUBLIC_ANDROID_CERTS_SHA256: { public: true, schema: (value) => value || undefined },
	PUBLIC_APPLE_STORE_URL: { public: true, schema: (value) => value || undefined },
	PUBLIC_APPLE_APP_ID: { public: true, schema: (value) => value || undefined },
	PUBLIC_WINDOWS_STORE_URL: { public: true, schema: (value) => value || undefined },
	PUBLIC_WINDOWS_APP_FAMILY_NAME: { public: true, schema: (value) => value || undefined }
});
