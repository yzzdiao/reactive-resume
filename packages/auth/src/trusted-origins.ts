export function getTrustedOrigins(appUrl: string, extraOrigins: string[] = []): string[] {
	const trustedOrigins = new Set<string>();

	// 额外信任源（如主站经 nginx 同源反代 /api/auth/*）；只接受合法 http(s) URL，取 origin 部分。
	for (const raw of extraOrigins) {
		try {
			const origin = new URL(raw).origin;
			if (origin.startsWith("http://") || origin.startsWith("https://")) trustedOrigins.add(origin);
		} catch {
			// ignore malformed values
		}
	}

	if (process.env.NODE_ENV !== "production") {
		trustedOrigins.add("http://localhost:3000");
		trustedOrigins.add("http://127.0.0.1:3000");
	}

	const configuredUrl = new URL(appUrl);
	trustedOrigins.add(configuredUrl.origin);

	if (configuredUrl.hostname === "localhost" || configuredUrl.hostname === "127.0.0.1") {
		const loopbackAlias = configuredUrl.hostname === "localhost" ? "127.0.0.1" : "localhost";
		configuredUrl.hostname = loopbackAlias;
		trustedOrigins.add(configuredUrl.origin);
	}

	return [...trustedOrigins];
}
