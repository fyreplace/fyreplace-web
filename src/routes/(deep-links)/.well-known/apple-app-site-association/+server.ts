import { json, type RequestHandler } from '@sveltejs/kit';
import * as env from '$app/env/public';

export const GET = (() =>
	json({
		applinks: {
			apps: [],
			details: [
				{
					appIDs: [env.PUBLIC_APPLE_APP_ID],
					components: [
						{
							'/': '/*',
							comment: 'Matches any URL'
						}
					],
					paths: ['*']
				}
			]
		},
		webcredentials: {
			apps: [env.PUBLIC_APPLE_APP_ID]
		},
		appclips: {
			apps: []
		}
	})) satisfies RequestHandler;
