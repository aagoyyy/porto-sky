import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { about } from "../data/profile";
import { useHover } from "../lib/useHover";

// A piece of paper on the table: thrown in from below, then free to move.
function Paper({ className, tilt, index, bounds, top, lift, children }) {
  const hover = useHover();

  return (
    <motion.div
      className={`paper ${className}`}
      style={{ zIndex: top }}
      drag={hover}
      dragConstraints={bounds}
      dragElastic={0.1}
      dragTransition={{ power: 0.2, timeConstant: 160 }}
      onPointerDown={lift}
      initial={{ opacity: 0, y: 260, rotate: tilt * 6 }}
      whileInView={{ opacity: 1, y: 0, rotate: tilt }}
      viewport={{ once: true, amount: 0.05, margin: "0px 0px 200px" }}
      whileHover={hover ? { scale: 1.03, rotate: tilt / 3 } : undefined}
      whileDrag={{ scale: 1.06, rotate: -tilt }}
      transition={{ type: "spring", stiffness: 120, damping: 15, delay: hover ? index * 0.09 : 0 }}
    >
      {children}
    </motion.div>
  );
}

function About() {
  const table = useRef(null);
  // The paper touched last lies on top.
  const [order, setOrder] = useState([]);
  const props = (id, index, tilt) => ({
    index,
    tilt,
    top: order.indexOf(id) + 2,
    lift: () => setOrder([...order.filter((other) => other !== id), id]),
  });

  return (
    <section className="about" id="about" ref={table} aria-labelledby="about-title">
      <div className="section-top">
        <h2 id="about-title">About me</h2>
        <p className="for-mouse">Go on, move things around.</p>
      </div>
      <div className="papers">
        <Paper className="photo" bounds={table} {...props("photo", 0, -4)}>
          <img src={about.photo} alt={about.photoIsSample ? "A hand holding a film camera" : about.name} draggable={false} />
          <p>
            {about.name}
            {about.photoIsSample && <small>Sample photo</small>}
          </p>
        </Paper>
        <Paper className="note is-white" bounds={table} {...props("story", 1, 2.5)}>
          <h3>Video editor in Indonesia</h3>
          <p>{about.story}</p>
        </Paper>
        <Paper className="note is-pink" bounds={table} {...props("jobs", 2, -3)}>
          <h3>Where I’ve worked</h3>
          <ul>
            {about.experience.map((job) => (
              <li key={job.role}>
                <b>{job.role}</b>
                {[job.place, job.time].filter(Boolean).join(", ")}
              </li>
            ))}
          </ul>
        </Paper>
        <Paper className="note is-green" bounds={table} {...props("tools", 3, -2)}>
          <h3>My tools</h3>
          <ul className="tools">
            {about.tools.map((tool) => (
              <li key={tool}>{tool}</li>
            ))}
          </ul>
        </Paper>
        <Paper className="note is-blue" bounds={table} {...props("open", 4, 3)}>
          <h3>Open to work</h3>
          <p>Freelance projects and full-time jobs, both welcome.</p>
        </Paper>
      </div>
    </section>
  );
}

export default About;
