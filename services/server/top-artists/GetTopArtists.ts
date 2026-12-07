import getCatalogPage from "@/services/server/getCatalogPage"

const GetTopArtists = () => getCatalogPage<Artist>(process.env.NEXT_PUBLIC_TOP_ARTISTS_API, "top artists")

export default GetTopArtists
