import { useEffect, useState } from "react";
import About from "./components/About";
import Contact from "./components/Contact";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import Process from "./components/Process";
import Work from "./components/Work";
import { about } from "./data/profile";
import { work } from "./data/work";
import { getMeta, paths } from "./lib/meta";

const firstName = about.name.split(" ")[0];

function App({ path }) {
  const lost = !paths.includes(path);
  const asked = work.find(({ slug }) => path === `/work/${slug}`)?.slug;
  const [slug, setSlug] = useState(asked ?? work[0].slug);

  useEffect(() => {
    document.title = getMeta(path).title;
    // A link to one kind of work opens right at the line.
    if (asked) document.getElementById("work").scrollIntoView({ behavior: "instant" });
  }, [path, asked]);

  if (lost) {
    return (
      <>
        <Navbar home="/" />
        <main>
          <Hero lines={["Lost in", "the clouds."]} text="There is no page at this address." />
        </main>
      </>
    );
  }

  return (
    <>
      <Navbar />
      <main>
        <Hero lines={[`Hi, I’m ${firstName}.`, "Look up."]} text="I edit videos worth stopping the scroll for." show={setSlug} />
        <About />
        <Work slug={slug} setSlug={setSlug} />
        <Process />
        <Contact />
      </main>
    </>
  );
}

export default App;
