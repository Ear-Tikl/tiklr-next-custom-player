import Artists from "@/components/artists/Artists"
import GetArtists from "@/services/server/artist/GetArtists"

export const dynamic = "force-dynamic"

export const metadata = {
    title: "Artists"
}

const ArtistsPage = async () => {
    const artists = await GetArtists()

    if (artists === null) {
        return <p role="status">The artist catalog is temporarily unavailable. Try again shortly.</p>
    }

    if (artists.length === 0) {
        return <p>No artists in the catalog yet.</p>
    }

    return <Artists artists={artists} />
}

export default ArtistsPage
