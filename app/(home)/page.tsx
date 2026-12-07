import GetTopArtists from "@/services/server/top-artists/GetTopArtists"
import GetTopMusics from "@/services/server/top-musics/GetTopMusics"
import GetTrends from "@/services/server/trends/GetTrends"

import Index from "@/components/index/Index"

export const dynamic = "force-dynamic"

const HomePage = async () => {
    const [trends, topArtists, topMusic] = await Promise.all([
        GetTrends(),
        GetTopArtists(),
        GetTopMusics(),
    ])

    if (trends === null && topArtists === null && topMusic === null) {
        return <p role="status">The catalog is temporarily unavailable. Try again shortly.</p>
    }

    return (
        <>
            {(trends === null || topArtists === null || topMusic === null) && (
                <p role="status">Some catalog sections are temporarily unavailable.</p>
            )}
            <Index trends={trends ?? []} topArtists={topArtists ?? []} topMusics={topMusic ?? []} />
        </>
    )
}

export default HomePage;
