# EarTikl web player

This is the part of EarTikl you see in the browser. The home screen shows trends, top tracks, and artists. From there you can search the catalog, play a track, and work with favorites, playlists, and recent plays. The [Spring API](https://github.com/Ear-Tikl/tklr-backend-spring) supplies the catalog and user records.

## Where to look in the code

- The [home page](app/%28home%29/page.tsx) fetches the three catalog lists. The [music page](app/%28pages%29/musics/page.tsx) reads the search query and decides whether to search the catalog or send a generation request.
- [GetMusics.ts](services/server/musics/GetMusics.ts) reads the `content` array in Spring’s paginated response. [PlayerControl.tsx](components/player/PlayerControl.tsx) gives the browser’s audio element the selected track’s `src` URL.
- The [login helper](services/server/users/GetLogin.ts) compares passwords in the browser. Use sample accounts for local development and keep real credentials out of `NEXT_PUBLIC_*` variables, which are visible in the browser.

## Run the player locally

Use Node.js and npm. The lockfile pins Next.js 13.5.6 and React 18. Start the Spring API and local MongoDB first, then put these URLs in `.env.local` to point the site at your own catalog.

```dotenv
NEXT_PUBLIC_USERS_API=http://localhost:8080/api/users
NEXT_PUBLIC_MUSICS_API=http://localhost:8080/api/musics
NEXT_PUBLIC_ARTISTS_API=http://localhost:8080/api/artists
NEXT_PUBLIC_TRENDS_API=http://localhost:8080/api/musics/trends
NEXT_PUBLIC_TOP_ARTISTS_API=http://localhost:8080/api/artists/top-artists
NEXT_PUBLIC_TOP_MUSICS_API=http://localhost:8080/api/musics/top-musics
```

```bash
npm ci
npm run dev
```

Open `http://localhost:3000/musics` for the full catalog. To try playback, add a sample track called *Piano sketch* to your local catalog and give it an audio URL you control. Enter `/search piano` and choose the track. The files in [server/](server/) show example records. A stub API needs to wrap lists in `content` just as Spring does.

## Where generation fits

Entering `/generate slow jazz piano with brushed drums` sends the prompt as a one-item `prompts` array and asks for a five-second clip. The code reads the destination from `NEXT_PUBLIC_FLASK_BACKEND`. The checked-in address ends in `/api/musics/generate/AUDIO_GEN`. In the public [Flask service](https://github.com/Ear-Tikl/tiklr-musicgen-flask-server), the equivalent path is `/generate/AUDIO_CRAFT`.

Pointing the player at that route will get the request to Flask. The response still needs adapting because Flask returns a list of audio URLs and the player expects track records. The Flask README shows how to try a prompt directly and open the resulting link.

Local checks passed for `npm run lint` and `npx --no-install tsc --noEmit --incremental false`. Lint reported existing hook warnings. The browser setup above is based on the source. [GPLv3 licence](LICENSE).
