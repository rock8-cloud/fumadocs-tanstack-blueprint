# Docs site

Documentation site built with [Fumadocs](https://fumadocs.dev) and [TanStack Start](https://tanstack.com/start), running on [Bun](https://bun.sh).

```bash
bun install
bun run dev
```

Open http://localhost:3000.

## Where things are

- `content/docs`: the pages
- `src/lib/shared.ts`: site name and repository link
- `src/styles/app.css`: theme

## Pictures and videos

Files in the storage bucket are served at `/media/<file name>`. Without the `S3_*` settings the site reads them from the local `media` folder, which is not committed.

## Settings

All optional, see `.env.example`. `S3_*` connects the bucket, `SITE_URL` is used in social preview links. Settings are read when the server starts, so one image works everywhere.

## Run in Docker

```bash
docker build -t docs .
docker run -p 3000:3000 docs
```
