import { useState } from "react";
import { motion } from "framer-motion";
import { about, contact } from "../data/profile";

const links = [
  ["WhatsApp", `https://wa.me/${contact.whatsapp}`, "green"],
  ["Email", `mailto:${contact.email}`, "yellow"],
  ["Instagram", `https://www.instagram.com/${contact.instagram}/`, "pink"],
  ["LinkedIn", contact.linkedin, "violet"],
  ["CV", contact.cv, "white"],
].filter(([, href]) => href);

// Spread out by the golden ratio, so they never bunch up.
const stars = Array.from({ length: 70 }, (_, i) => ({
  left: `${(i * 61.803) % 100}%`,
  top: `${(i * 37.13) % 88}%`,
  width: 2 + (i % 3) * 1.5,
  animationDelay: `${(i % 11) * -0.7}s`,
}));

function Contact() {
  const [wishes, setWishes] = useState([]);

  return (
    <section
      className="contact"
      id="contact"
      aria-labelledby="contact-title"
      onPointerDown={(event) => {
        if (event.target.closest("a")) return;
        const box = event.currentTarget.getBoundingClientRect();
        const wish = { id: event.timeStamp, left: event.clientX - box.left, top: event.clientY - box.top };
        setWishes([...wishes.slice(-7), wish]);
      }}
    >
      <div className="stars" aria-hidden="true">
        {stars.map((star, i) => (
          <i key={i} style={{ ...star, height: star.width }} />
        ))}
        {wishes.map(({ id, left, top }) => (
          <span key={id} className="wish" style={{ left, top }} />
        ))}
      </div>
      <motion.div
        className="moon"
        aria-hidden="true"
        initial={{ y: 220 }}
        whileInView={{ y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1] }}
      />
      <h2 id="contact-title">
        Got footage?
        <br />
        Let’s talk.
      </h2>
      <p>
        I’m open to freelance projects and job opportunities. Hiring? Email works
        best. Need a wish first? Press the sky.
      </p>
      <ul>
        {links.map(([label, href, color], i) => (
          <motion.li
            key={label}
            initial={{ opacity: 0, scale: 2, rotate: i % 2 ? 24 : -24 }}
            whileInView={{ opacity: 1, scale: 1, rotate: i % 2 ? 3 : -3 }}
            whileHover={{ rotate: 0, scale: 1.07, transition: { type: "spring", stiffness: 500, damping: 14 } }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 380, damping: 20, delay: 0.15 + i * 0.09 }}
          >
            <a
              className={`sticker is-${color}`}
              href={href}
              {...(href.startsWith("mailto:") ? {} : { target: "_blank", rel: "noopener noreferrer" })}
            >
              {label}
            </a>
          </motion.li>
        ))}
      </ul>
      <footer>
        <span>{about.name}, Indonesia</span>
        <a href="#top">Back up to the sky</a>
      </footer>
    </section>
  );
}

export default Contact;
