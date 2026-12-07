import getCatalogPage from "@/services/server/getCatalogPage"

const GetTrends = () => getCatalogPage<Music>(process.env.NEXT_PUBLIC_TRENDS_API, "trends")

export default GetTrends
