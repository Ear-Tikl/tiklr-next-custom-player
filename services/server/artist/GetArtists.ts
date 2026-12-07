import getCatalogPage from "@/services/server/getCatalogPage"

const GetArtists = () => getCatalogPage<Artist>(process.env.NEXT_PUBLIC_ARTISTS_API, "artists")

export default GetArtists
