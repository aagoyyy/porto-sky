import { useEffect, useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { steps } from "../data/profile";

const ROUTE = "M-20 190 C160 40 300 40 420 130 S640 260 760 150 S1010 10 1120 90 S1300 190 1460 20";

// A paper plane flies along as you scroll, and leaves its trail behind.
function Process() {
  const reducedMotion = useReducedMotion();
  const section = useRef(null);
  const route = useRef(null);
  const plane = useRef(null);
  const { scrollYProgress } = useScroll({ target: section, offset: ["start 75%", "end 85%"] });
  const smooth = useSpring(scrollYProgress, { stiffness: 70, damping: 20 });
  const flown = useTransform(smooth, (value) => (reducedMotion ? 1 : value));

  useEffect(() => {
    const fly = (value) => {
      const length = route.current.getTotalLength();
      // Reduced motion parks the plane near the end of the route.
      const at = Math.min(Math.max(value, 0), 1) * length * (reducedMotion ? 0.93 : 1);
      const here = route.current.getPointAtLength(at);
      const next = route.current.getPointAtLength(Math.min(at + 6, length));
      const back = route.current.getPointAtLength(Math.max(at - 6, 0));
      const angle = (Math.atan2(next.y - back.y, next.x - back.x) * 180) / Math.PI;
      plane.current.setAttribute("transform", `translate(${here.x} ${here.y}) rotate(${angle})`);
    };
    fly(flown.get());
    return flown.on("change", fly);
  }, [flown, reducedMotion]);

  return (
    <section className="process" id="process" ref={section} aria-labelledby="process-title">
      <div className="section-top">
        <h2 id="process-title">How I work</h2>
        <p>From raw files to finished video, in three steps.</p>
      </div>
      <svg className="flight" viewBox="0 0 1440 260" aria-hidden="true">
        <defs>
          <mask id="flown" maskUnits="userSpaceOnUse" x="-40" y="-40" width="1520" height="340">
            <motion.path d={ROUTE} stroke="#fff" strokeWidth="30" fill="none" style={{ pathLength: flown }} />
          </mask>
        </defs>
        <path ref={route} d={ROUTE} className="trail" mask="url(#flown)" />
        <g ref={plane}>
          <path d="M44 0 L-34 -30 L-18 0 L-34 30 Z" fill="#fff" />
          <path d="M44 0 L-18 0 L-34 30 Z" fill="#ffd3c2" />
        </g>
      </svg>
      <ol className="steps">
        {steps.map((step, i) => (
          <motion.li
            key={step.title}
            initial={{ opacity: 0, y: 90 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ type: "spring", stiffness: 110, damping: 16, delay: i * 0.1 }}
          >
            <b>{i + 1}</b>
            <h3>{step.title}</h3>
            <p>{step.text}</p>
          </motion.li>
        ))}
      </ol>
    </section>
  );
}

export default Process;
