import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { contact } from "../data/profile";

const links = [
  ["work", "Work"],
  ["about", "About"],
  ["process", "How I work"],
  ["contact", "Contact"],
];

// `home` is empty on the one page, and "/" where the sections are elsewhere.
function Navbar({ home = "" }) {
  const [here, setHere] = useState(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const look = () => {
      const passed = links.filter(([id]) => {
        const section = document.getElementById(id);
        return section && section.getBoundingClientRect().top < window.innerHeight * 0.4;
      });
      setHere(passed.at(-1)?.[0] ?? null);
    };
    look();
    window.addEventListener("scroll", look, { passive: true });
    return () => window.removeEventListener("scroll", look);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event) => event.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const whatsapp = (
    <a className="nav-button" href={`https://wa.me/${contact.whatsapp}`} target="_blank" rel="noopener noreferrer">
      WhatsApp me
    </a>
  );
  const list = links.map(([id, label]) => (
    <a
      key={id}
      href={`${home}#${id}`}
      className={here === id ? "is-here" : undefined}
      aria-current={here === id ? "location" : undefined}
      onClick={() => setOpen(false)}
    >
      {here === id && !open && <motion.span layoutId="here" className="nav-here" />}
      {label}
    </a>
  ));

  return (
    <motion.header
      className="navbar"
      initial={{ y: -120 }}
      animate={{ y: 0 }}
      transition={{ type: "spring", stiffness: 130, damping: 17, delay: 0.15 }}
    >
      <a className="nav-logo" href={home || "#top"} onClick={() => setOpen(false)}>
        Agoyy
      </a>
      <nav aria-label="Main">
        {list}
        {whatsapp}
      </nav>
      <button
        type="button"
        className="nav-menu"
        aria-expanded={open}
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen(!open)}
      >
        {open ? <X size={26} strokeWidth={2.6} /> : <Menu size={26} strokeWidth={2.6} />}
      </button>
      <AnimatePresence>
        {open && (
          <motion.nav
            className="nav-panel"
            aria-label="Menu"
            initial={{ opacity: 0, y: -18, rotate: -2 }}
            animate={{ opacity: 1, y: 0, rotate: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ type: "spring", stiffness: 340, damping: 24 }}
          >
            {list}
            {whatsapp}
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}

export default Navbar;
