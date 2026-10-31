import translations from '$lib/data/translations.json';

function getQuality(language: string) {
	return parseFloat(language.split('q=')[1] || '1');
}

export function getLanguages(request: Request) {
	return (request.headers.get('accept-language') ?? '')
		.split(',')
		.map((entry) => entry.trim())
		.sort((a, b) => getQuality(b) - getQuality(a))
		.map((entry) => entry.split(';')[0]!.trim())
		.filter((language) => language !== '');
}

export function getOptimalLanguage(languages: readonly string[]) {
	return languages.find((language) => Object.keys(translations).includes(language)) ?? 'en';
}
