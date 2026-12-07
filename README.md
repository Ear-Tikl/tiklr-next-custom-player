# EarTikl player

This Next.js prototype browses a music catalog, searches by track name, and plays media URLs returned by the catalog. It also has profile, favorites, recents, and playlist screens. The companion [Spring catalog API](https://github.com/Ear-Tikl/tklr-backend-spring) supplies the data. The player is licensed under [GPLv3](LICENSE).

## How it works

- The [home page](app/%28home%29/page.tsx) fetches trends, top tracks, and top artists from Spring. The [music page](app/%28pages%29/musics/page.tsx) supports `/search`, `/generate`, and `/genre8` prefixes in its `query` parameter. An empty query lists the catalog.
- [GetMusics.ts](services/server/musics/GetMusics.ts) reads Spring's paginated `content` array for catalog searches. [PlayerControl.tsx](components/player/PlayerControl.tsx) plays each track's `src` URL in the browser.
- Generation is partial wiring. `GetMusics.ts` sends `POST` with `prompts: [query]` and `?duration=5`. The checked-in configuration points to `/api/musics/generate/AUDIO_GEN`, which the public [Flask service](https://github.com/Ear-Tikl/tiklr-musicgen-flask-server) does not expose. Even if the endpoint is set to Flask's `/generate/AUDIO_CRAFT`, Flask returns `urls` and the player expects `content` with track objects. There is no adapter that turns generated URLs into playable catalog records.

## Run the catalog UI locally

Use Node.js and npm with the checked-in lockfile (Next.js 13.5.6, React 18, TypeScript, Sass, and Zustand). Start the Spring API and a local MongoDB instance first. Add synthetic catalog records with playable media URLs you control if you want to try playback. The JSON in [server/](server/) documents the old data shape, and plain JSON Server responses would need an adapter to match Spring's paginated responses.

Create a local `.env.local` to override the historical service URLs in `.env`:

```dotenv
NEXT_PUBLIC_TITLE=EarTikl
NEXT_PUBLIC_AUTH_STORE=eartikl-local-auth
NEXT_PUBLIC_APP_STORE=eartikl-local-app
NEXT_PUBLIC_THEME_STORE=eartikl-local-theme
NEXT_PUBLIC_AUTH_TOKEN_CREDIT=24
NEXT_PUBLIC_ENCRYPTION_KEY=0000000000000000000000000000000000000000000000000000000000000000
NEXT_PUBLIC_USERS_API=http://localhost:8080/api/users
NEXT_PUBLIC_MUSICS_API=http://localhost:8080/api/musics
NEXT_PUBLIC_TRENDS_API=http://localhost:8080/api/musics/trends
NEXT_PUBLIC_ARTISTS_API=http://localhost:8080/api/artists
NEXT_PUBLIC_TOP_ARTISTS_API=http://localhost:8080/api/artists/top-artists
NEXT_PUBLIC_TOP_MUSICS_API=http://localhost:8080/api/musics/top-musics
NEXT_PUBLIC_FLASK_BACKEND=http://localhost:8081/generate/AUDIO_CRAFT
```

The example encryption value is a public placeholder for the local prototype. `NEXT_PUBLIC_*` values are exposed to the browser. The [login helper](services/server/users/GetLogin.ts) compares passwords in the browser and creates a client-side token. Use synthetic accounts for local development. The Shazam and Deezer helpers in [services/](services/) have no call sites in the catalog flow, so those keys are unnecessary for this path.

```bash
npm ci
npm run dev
```

Open `http://localhost:3000/musics` to browse or enter `/search piano` to search the catalog. The Flask URL in the example is only for inspecting the request. It assumes Flask is deliberately started on port 8081 so both services can be used on one machine. The response mismatch still prevents playback of generated tracks from that route.

`npm run lint` and `npx --no-install tsc --noEmit --incremental false` passed locally with the locked packages installed without lifecycle scripts. Lint reported existing React Hook warnings. `npm run build` and the runtime steps above are documented from source inspection. This checkout has no automated browser tests or evidence that the published site runs the current generation path.
