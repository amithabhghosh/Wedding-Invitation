import React from "react";
import { motion } from "framer-motion";
import {
  FaPlay,
  FaStepBackward,
  FaStepForward
} from "react-icons/fa";

const HeroSection = () => {
  return (
    <motion.section
      initial={{ opacity: 0, y: 80 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1.4 }}
      className="card heroCard"
    >

      <img
        className="mainImg"
    src="https://images.unsplash.com/photo-1520854221256-17451cc331bf?q=80&w=1200&auto=format&fit=crop"
        alt=""
      />

      <div className="leaf leafTop"></div>

      <div className="quoteBox">
        <p>
          "No longer two, but one.
          Therefore what God has joined together,
          let no one separate."
        </p>

        <span>(Matthew 19:6)</span>
      </div>

      <h1 className="coupleNames">
        Gabriela <br /> & <br /> Alejandro
      </h1>

      <div className="musicText">
        Play our song
      </div>

      <div className="musicControls">

        <FaStepBackward />

        <button className="playBtn">
          <FaPlay />
        </button>

        <FaStepForward />

      </div>

      <div className="inviteText">
        With the love that unites us,
        the blessing of God and the support
        of our parents, we invite you to
        celebrate the happiest day of our lives.
      </div>

      <div className="dateBox">

        <span>SATURDAY</span>

        <h2>24</h2>

        <span>2025</span>

      </div>

      <div className="monthText">
        AUGUST
      </div>

      <div className="countdownTitle">
        COUNTDOWN
      </div>

      <div className="countdown">

        <div>
          <h3>119</h3>
          <p>Days</p>
        </div>

        <div>
          <h3>22</h3>
          <p>Hours</p>
        </div>

        <div>
          <h3>04</h3>
          <p>Min</p>
        </div>

        <div>
          <h3>46</h3>
          <p>Sec</p>
        </div>

      </div>

      <img
        className="bottomImg"
        src="https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=1200&auto=format&fit=crop"
        alt=""
      />

      <div className="leaf leafBottom"></div>

    </motion.section>
  );
};

export default HeroSection;