const CATALOG_TIMEOUT_MS = 10_000

export default async function getCatalogPage<T>(url: string | undefined, label: string): Promise<T[] | null> {
    try {
        if (!url) {
            throw new Error("Catalog endpoint is not configured")
        }

        const response = await fetch(url, {
            headers: { Accept: "application/json" },
            signal: AbortSignal.timeout(CATALOG_TIMEOUT_MS),
        })
        if (!response.ok) {
            throw new Error(`Catalog returned HTTP ${response.status}`)
        }

        const page: { content?: unknown } | null = await response.json()
        if (!Array.isArray(page?.content)) {
            throw new Error("Catalog response is missing a content array")
        }

        return page.content
    } catch (error) {
        console.error(`Could not load ${label}`, error)
        return null
    }
}
