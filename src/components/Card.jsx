import { useEffect, useRef } from "react";
import { motion, useAnimationFrame, useInView, useMotionValue, useReducedMotion } from "framer-motion";
import { Play } from "lucide-react";
import { readVideo } from "../lib/video";

const SAG = 56; // how far the line hangs down in the middle

// A video pegged to the line. It is a small pendulum: the wind, the scrolling
// and the mouse all push it, and gravity brings it back.
function Card({ video, wide, index, count, playing, open }) {
  const reducedMotion = useReducedMotion();
  const card = useRef(null);
  const player = useRef(null);
  const swing = useRef({ angle: 0, speed: 0, scroll: null });
  const inView = useInView(card);
  const tilt = [2.5, -2.5, 2][index % 3];
  const rotate = useMotionValue(tilt);
  const { kind, image } = readVideo(video.url);
  const still = video.image || image;
  const along = (index + 0.5) / count;

  useEffect(() => {
    if (!player.current) return;
    if (inView && playing && !reducedMotion) player.current.play().catch(() => {});
    else player.current.pause();
  }, [inView, playing, reducedMotion]);

  useAnimationFrame((time, delta) => {
    if (!inView || reducedMotion) return;
    const me = swing.current;
    const step = Math.min(delta, 32) / 1000;
    const scrolled = me.scroll === null ? 0 : window.scrollY - me.scroll;
    me.scroll = window.scrollY;
    const wind = Math.sin(time / 900 + index * 1.3) * 30 + Math.sin(time / 2300 + index) * 22;
    me.speed += (wind - 38 * me.angle - 1.7 * me.speed) * step + scrolled * (index % 2 ? 0.16 : -0.16);
    me.speed = Math.max(-90, Math.min(90, me.speed));
    me.angle += me.speed * step;
    rotate.set(tilt + me.angle);
  });

  return (
    <motion.button
      ref={card}
      type="button"
      className={`card${wide ? " is-wide" : ""}`}
      style={{ rotate, marginTop: 4 * SAG * along * (1 - along) }}
      aria-label={`Watch ${video.title}`}
      onPointerMove={(event) => {
        if (event.pointerType === "mouse") swing.current.speed -= event.movementX * 0.9;
      }}
      onClick={() => open(video)}
    >
      <i className="peg" />
      <i className="peg is-right" />
      <span className="card-video">
        {kind === "file" ? (
          <video ref={player} src={video.url} poster={still || undefined} muted loop playsInline preload="metadata" />
        ) : (
          still && <img src={still} alt="" loading="lazy" />
        )}
        <span className="card-play">
          <Play size={26} fill="currentColor" strokeWidth={0} />
        </span>
      </span>
      <span className="card-name">
        {video.title}
        {video.note && <small>{video.note}</small>}
      </span>
    </motion.button>
  );
}

export default Card;
