
import { motion } from "framer-motion";
import React, { useRef, useState } from "react";
import {
  FaPlay,
  FaPause,
  FaMusic,
  FaVolumeUp
} from "react-icons/fa";
export const HeroSection = () => {

  const audioRef = useRef(null);

  const [playing, setPlaying] = useState(false);

  const toggleMusic = () => {
    if (!playing) {
      audioRef.current.play();
      setPlaying(true);
    } else {
      audioRef.current.pause();
      setPlaying(false);
    }
  };

  return (
      <motion.section
      initial={{ opacity: 0, y: 80 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1.4 }}
      className="heroSection"
    >
      <div className="topEnvelope">
        <div className="envelopeFlap"></div>

        <div className="namesBox">
          <h1>AkhilNath</h1>
          <span>&</span>
          <h1>Amirtha</h1>
        </div>
      </div>

      <div className="dateText">28.05.2026</div>

      <div className="coupleImageWrap">
        <img
          src="https://images.unsplash.com/photo-1520854221256-17451cc331bf?q=80&w=1200&auto=format&fit=crop"
          alt="couple"
        />
      </div>

      <p className="quoteText">
       I will belong to no one else, only to you. Until my bones turn to ashes.
      </p>

        <div className="musicPlayer">

      <FaMusic className="musicSideIcon" />

      <div className="musicLine"></div>

      <button
        className={`playBtn ${playing ? "activeBtn" : ""}`}
        onClick={toggleMusic}
      >
        {playing ? <FaPause /> : <FaPlay />}
      </button>

      <div className="musicLine"></div>

      <FaVolumeUp className="musicSideIcon" />

      {/* AUDIO */}
      <audio
        ref={audioRef}
        loop
        src="/music/wedding-song.mp3"
      ></audio>

    </div>
    </motion.section>
  )
}
