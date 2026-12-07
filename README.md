# EarTikl web player

Browse tracks, search by name, and play them in the browser. The [Spring API](https://github.com/Ear-Tikl/tklr-backend-spring) supplies tracks, artists, and profile data. The [player](components/player/PlayerControl.tsx) gets the audio directly from each track’s `src` URL.

## Run the player

Use Node.js and npm. The lockfile pins Next.js 13.5.6 and React 18. Start the Spring API with local MongoDB, then add these URLs to `.env.local` so the player uses your local catalog.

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

Open `http://localhost:3000/musics`. Add a track with a playable audio URL to your local catalog, then try `/search piano`. The files in [server/](server/) are examples. The player expects Spring’s paginated `content` response.

## The unfinished part

The search box also accepts `/generate`. The [request code](services/server/musics/GetMusics.ts) reads `NEXT_PUBLIC_FLASK_BACKEND`, but its checked-in URL points to a route the [Flask service](https://github.com/Ear-Tikl/tiklr-musicgen-flask-server) doesn’t serve. Flask returns `urls`, while the player still expects `content`. You can open a generated URL separately.

Use sample accounts locally. [Login](services/server/users/GetLogin.ts) checks passwords in the browser, and `NEXT_PUBLIC_*` variables are visible to anyone using the site.

`npm run lint` passed with existing hook warnings. `npx --no-install tsc --noEmit --incremental false` passed. The run steps are from source inspection. [GPLv3 licence](LICENSE).
