import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Card from "./Card";
import Player from "./Player";
import { work } from "../data/work";

// One washing line. Picking a kind of work pulls the next load along it.
function Work({ slug, setSlug }) {
  const [playing, setPlaying] = useState(null);
  const item = work.find((kind) => kind.slug === slug);

  return (
    <section className="work" id="work" aria-labelledby="work-title">
      <div className="section-top">
        <h2 id="work-title">Fresh cuts</h2>
        <p>My work, hung out to dry. Give one a push, or press it to watch.</p>
      </div>

      <nav className="tabs" aria-label="Kinds of work">
        {work.map((kind) => (
          <a
            key={kind.slug}
            href={`/work/${kind.slug}`}
            className={`sticker is-${kind.sticker}`}
            aria-current={kind === item || undefined}
            onClick={(event) => {
              if (event.metaKey || event.ctrlKey || event.shiftKey) return;
              event.preventDefault();
              setSlug(kind.slug);
            }}
          >
            {kind.title}
          </a>
        ))}
      </nav>
      <p className="work-text" aria-live="polite">
        {item.text}
      </p>

      <div className="line">
        <div className="line-inside">
          <svg className="rope" viewBox="0 0 1000 60" preserveAspectRatio="none" aria-hidden="true">
            <path d="M0 2 Q500 114 1000 2" vectorEffect="non-scaling-stroke" />
          </svg>
          <AnimatePresence initial={false}>
            <motion.div
              key={item.slug}
              className="load"
              initial={{ x: "105%" }}
              animate={{ x: 0 }}
              exit={{ x: "-105%" }}
              transition={{ type: "spring", stiffness: 60, damping: 14 }}
            >
              {item.videos.length ? (
                item.videos.map((video, i) => (
                  <Card
                    key={video.url}
                    video={video}
                    wide={item.wide}
                    index={i}
                    count={item.videos.length}
                    playing={!playing}
                    open={setPlaying}
                  />
                ))
              ) : (
                <p className="empty">Still in the wash. These videos are on the way.</p>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {playing && <Player video={playing} close={() => setPlaying(null)} />}
    </section>
  );
}

export default Work;
