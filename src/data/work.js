// SAMPLE VIDEOS: every /sample/ file is free stock footage from coverr.co, not
// my work. Replace them all before sharing the site, then delete public/sample.
//
// The four kinds of work. Each one is a sticker on the first screen, a line of
// videos under Work, and a page of its own at /work/<slug>.
//
// text   : one line under the title
// sticker: yellow, pink, green or violet
// wide   : true for 16:9 videos, leave out for vertical 9:16
// videos : leave empty and the line says the videos are on the way. Each video is
//   {
//     title: "Video title",
//     url: "https://youtube.com/shorts/...",  YouTube, Vimeo, a file such as
//                                             "/work/clip.mp4", or any other link
//     image: "/work/clip.jpg",                optional, YouTube has its own
//     note: "Edit, color, sound",             optional
//   }
export const work = [
  {
    slug: "talking-head",
    sticker: "yellow",
    title: "Talking head",
    text: "People talking to camera, cut tight so nobody drifts off.",
    videos: [
      {
        title: "Forest interview",
        url: "/sample/talking-1.mp4",
        image: "/sample/talking-1.jpg",
        note: "Sample",
      },
      {
        title: "Coffee shop chat",
        url: "/sample/talking-2.mp4",
        image: "/sample/talking-2.jpg",
        note: "Sample",
      },
      {
        title: "Studio portrait",
        url: "/sample/talking-3.mp4",
        image: "/sample/talking-3.jpg",
        note: "Sample",
      },
    ],
  },
  {
    slug: "motion-graphics",
    sticker: "pink",
    title: "Motion graphics",
    text: "Titles, shapes and light that give an idea some rhythm.",
    videos: [
      {
        title: "Projected type",
        url: "/sample/motion-1.mp4",
        image: "/sample/motion-1.jpg",
        note: "Sample",
      },
      {
        title: "Blue glitter",
        url: "/sample/motion-2.mp4",
        image: "/sample/motion-2.jpg",
        note: "Sample",
      },
      {
        title: "Red neon",
        url: "/sample/motion-3.mp4",
        image: "/sample/motion-3.jpg",
        note: "Sample",
      },
    ],
  },
  {
    slug: "organic-social-content",
    sticker: "green",
    title: "Organic social content",
    text: "Everyday posts that feel made by a person, not an ad.",
    videos: [
      {
        title: "Festive makeup",
        url: "/sample/organic-1.mp4",
        image: "/sample/organic-1.jpg",
        note: "Sample",
      },
      {
        title: "Polaroid day",
        url: "/sample/organic-2.mp4",
        image: "/sample/organic-2.jpg",
        note: "Sample",
      },
      {
        title: "Market find",
        url: "/sample/organic-3.mp4",
        image: "/sample/organic-3.jpg",
        note: "Sample",
      },
    ],
  },
  {
    slug: "longform",
    sticker: "violet",
    title: "Longform",
    text: "Longer stories with a pace that keeps people to the end.",
    wide: true,
    videos: [
      {
        title: "Behind the makeup",
        url: "/sample/longform-2.mp4",
        image: "/sample/longform-2.jpg",
        note: "Sample",
      },
      {
        title: "Vlog by the sea",
        url: "/sample/longform-1.mp4",
        image: "/sample/longform-1.jpg",
        note: "Sample",
      },
      {
        title: "Morning at the coast",
        url: "/sample/longform-3.mp4",
        image: "/sample/longform-3.jpg",
        note: "Sample",
      },
    ],
  },
];

// The sky behind the first screen.
export const sky = { url: "/sample/sky.mp4", image: "/sample/sky.jpg" };
