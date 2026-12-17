# Project media

One folder per project `id` from `src/data/projects.ts`:

`public/media/<id>/`

- `demo.mp4`: a short, silent demo loop (1280 px wide, H.264, about 1 MB). It plays muted on the homepage and on the project page.
- `poster.jpg`: the still shown before the video plays and on the project tiles.
- `shot1.jpg`, `shot2.jpg`…: screenshots for "Inside the app".
- Any photos from the event.

Files are not picked up automatically. List them for the project in `EXTRA` in `src/data/catalog.ts`, with alt text and an optional caption.
