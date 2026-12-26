import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { X } from "lucide-react";
import { readVideo } from "../lib/video";

function Player({ video, close }) {
  const dialog = useRef(null);
  const { kind, src } = readVideo(video.url);

  useEffect(() => {
    dialog.current.showModal();
  }, []);

  return (
    <dialog
      ref={dialog}
      className="player"
      aria-label={video.title}
      onClose={close}
      onClick={(event) => event.target === dialog.current && dialog.current.close()}
    >
      <motion.div
        className="player-print"
        initial={{ y: "70vh", rotate: 14 }}
        animate={{ y: 0, rotate: 0 }}
        transition={{ type: "spring", stiffness: 150, damping: 18 }}
      >
        {kind === "file" ? (
          <video src={video.url} controls autoPlay playsInline />
        ) : kind === "embed" ? (
          <iframe
            src={src(0)}
            title={video.title}
            allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <a className="button" href={video.url} target="_blank" rel="noopener noreferrer">
            Open {video.title}
          </a>
        )}
        <div className="player-bar">
          <p>{video.title}</p>
          <button type="button" aria-label="Close" onClick={() => dialog.current.close()}>
            <X size={26} strokeWidth={2.6} />
          </button>
        </div>
      </motion.div>
    </dialog>
  );
}

export default Player;
