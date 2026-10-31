import { json, type RequestHandler } from '@sveltejs/kit';
import * as env from '$app/env/public';

export const GET = (() =>
	json([
		{
			packageFamilyName: env.PUBLIC_WINDOWS_APP_FAMILY_NAME,
			paths: ['*'],
			excludePaths: []
		}
	])) satisfies RequestHandler;
