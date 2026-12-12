# stronger-site

The landing page for [Stronger](https://github.com/hassanaziz0012/stronger), a workout tracker for Android. Live at <https://stronger.hassandev.me>.

[![Watch the Stronger video (3:40)](assets/video/readme-thumb.jpg)](https://stronger.hassandev.me/#watch)

Plain HTML, CSS and JavaScript with no build step. Open `index.html`, or serve the folder:

```bash
python3 -m http.server 8000
```

Screenshots and the clip in `assets/img` are the app running on a Pixel 9. The product video in `assets/video` is played by the section under the hero, with a poster frame and captions beside it. The fonts in `assets/fonts` are Google Sans Flex (OFL), the same instances the app ships.

## Deploy

```bash
npx wrangler deploy
```

The site is a Cloudflare Worker with static assets. `worker.js` only handles the MP4s, answering range requests so the video can be seeked.

## Author

Built by [Hassan Aziz](https://hassandev.me).
