const REVALIDATE_SECONDS = 60 * 60;

export const githubFetch = (path: string) => {
	const headers: Record<string, string> = {
		'User-Agent': 'pauchiner.dev',
		Accept: 'application/vnd.github+json'
	};
	const token = process.env.GITHUB_TOKEN;
	if (token) {
		headers.Authorization = `Bearer ${token}`;
	}

	return fetch(`https://api.github.com${path}`, {
		headers,
		next: {revalidate: REVALIDATE_SECONDS}
	});
};
