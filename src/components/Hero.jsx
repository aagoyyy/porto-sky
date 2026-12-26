import { useEffect, useRef } from "react";
import { motion, useInView, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { about } from "../data/profile";
import { sky, work } from "../data/work";

// Where each sticker lands: tilt, and how late it arrives.
const spots = [
  { rotate: -11, delay: 0.75 },
  { rotate: 9, delay: 0.88 },
  { rotate: 7, delay: 1.01 },
  { rotate: -8, delay: 1.14 },
];

function Sticker({ item, spot, index, bounds, show }) {
  // A drag ends with a click, which should not count as a press.
  const dragged = useRef(false);

  return (
    <motion.a
      href="#work"
      draggable={false}
      className={`sticker sticker-${index + 1} is-${item.sticker}`}
      drag
      dragConstraints={bounds}
      dragElastic={0.12}
      dragTransition={{ power: 0.25, timeConstant: 180 }}
      initial={{ opacity: 0, scale: 2.4, rotate: spot.rotate * 3 }}
      animate={{ opacity: 1, scale: 1, rotate: spot.rotate }}
      transition={{ type: "spring", stiffness: 420, damping: 22, delay: spot.delay }}
      whileHover={{ scale: 1.08, rotate: 0, transition: { type: "spring", stiffness: 500, damping: 14 } }}
      whileDrag={{ scale: 1.18, rotate: -spot.rotate, zIndex: 5 }}
      onPointerDown={() => {
        dragged.current = false;
      }}
      onDragStart={() => {
        dragged.current = true;
      }}
      onClick={(event) => {
        if (dragged.current) event.preventDefault();
        else show(item.slug);
      }}
    >
      {item.title}
    </motion.a>
  );
}

function Hero({ lines, text, show }) {
  const reducedMotion = useReducedMotion();
  const section = useRef(null);
  const player = useRef(null);
  const inView = useInView(section);
  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end start"] });
  // Scrolling lifts the words into the sky while the land stays behind.
  const land = useTransform(scrollYProgress, [0, 1], ["0%", reducedMotion ? "0%" : "24%"]);
  const zoom = useTransform(scrollYProgress, [0, 1], [1.02, reducedMotion ? 1.02 : 1.16]);
  const rise = useTransform(scrollYProgress, [0, 1], [0, reducedMotion ? 0 : -160]);

  useEffect(() => {
    if (inView && !reducedMotion) player.current.play().catch(() => {});
    else player.current.pause();
  }, [inView, reducedMotion]);

  return (
    <section className="hero" id="top" ref={section}>
      <motion.video
        ref={player}
        className="hero-sky"
        style={{ y: land, scale: zoom }}
        src={sky.url}
        poster={sky.image}
        muted
        loop
        playsInline
        preload="auto"
        aria-hidden="true"
      />
      <motion.div className="hero-words" style={{ y: rise }}>
        <h1 aria-label={lines.join(" ")}>
          {lines.map((line, row) => (
            <span className="hero-line" key={line} aria-hidden="true">
              {line.split(" ").map((word, i) => (
                <motion.span
                  key={word}
                  initial={{ opacity: 0, y: -140, rotate: i % 2 ? 9 : -9 }}
                  animate={{ opacity: 1, y: 0, rotate: 0 }}
                  transition={{ type: "spring", stiffness: 190, damping: 13, delay: 0.25 + (row * 3 + i) * 0.09 }}
                >
                  {word}
                </motion.span>
              ))}
            </span>
          ))}
        </h1>
        <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8, duration: 0.5 }}>
          {text}
        </motion.p>
      </motion.div>
      {show ? (
        <div className="stickers">
          {work.map((item, i) => (
            <Sticker key={item.slug} item={item} index={i} spot={spots[i % spots.length]} bounds={section} show={show} />
          ))}
        </div>
      ) : (
        <a className="button hero-home" href="/">
          Back to {about.name.split(" ")[0]}’s page
        </a>
      )}
    </section>
  );
}

export default Hero;
