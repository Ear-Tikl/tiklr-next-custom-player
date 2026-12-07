import getCatalogPage from "@/services/server/getCatalogPage"

const GetTopMusics = () => getCatalogPage<Music>(process.env.NEXT_PUBLIC_TOP_MUSICS_API, "top tracks")

export default GetTopMusics
