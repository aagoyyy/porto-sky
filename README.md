# Porto Sky

Portfolio of Yoga Imam Sumbadri, video editor. One page that runs through a day: a real sky, videos drying on a washing line at noon, notes about Yoga in the afternoon, a paper plane at sunset, and contact links under the stars. Built with React, Vite and Framer Motion.

## What moves

- The stickers on the first screen can be dragged. Press one to see that kind of work.
- Videos on the line swing with the wind, the scrolling and the mouse. Each kind of work is pulled in along the line.
- The notes under About can be moved around with a mouse.
- The paper plane flies as you scroll.
- Press the night sky for a shooting star.

People who ask their device for less motion get a calm version.

## Run it

```bash
npm install
npm run dev
```

`npm run build` writes the site to `dist/`, with a real HTML file for every page.

## Edit the content

| What | Where |
| --- | --- |
| The four kinds of work, their videos, and the sky video | `src/data/work.js` |
| Photo, story, experience, tools, process, contact | `src/data/profile.js` |
| Headline on the first screen | `src/App.jsx` |
| Colours | top of `src/styles/global.css` and `--day` in `src/styles/sections.css` |
| Page titles and descriptions | `src/lib/meta.js` |
| Link preview image (1200 x 630) | `public/og-image.png` |

## Before sharing it

- Everything in `public/sample/` is free stock footage from coverr.co, not my work. Replace it in both data files, then delete the folder.
- Search engines are told to stay away while a `/sample/` video or the sample photo is in use. That lifts by itself once they are replaced.
- Set `SITE_URL` to the site's address when building (Vercel does this by itself). It is used for link previews and the sitemap.
