import React from "react";
import { motion } from "framer-motion";
import "./OpeningCard.css";
import image from "../public/Image1.jpeg"
const OpeningCard = () => {
  return (
    <motion.section
      initial={{ opacity: 0, scale: 1.1 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1.6 }}
      className="openingCard"
    >

      {/* DARK OVERLAY */}
      <div className="overlay"></div>

      {/* COUPLE IMAGE */}
      <img
        src={image}
        alt="couple"
      />

      {/* CONTENT */}
      <div className="openingContent">

        <p className="weddingText">
          Wedding Invitation
        </p>

        <h1>
          Amirtha
        </h1>

        <span className="andText">
          weds
        </span>

        <h1>
          Akhilnath
        </h1>

        <div className="openingLine"></div>

        <p className="dateTextHero">
          MAY 28 • 2026
        </p>

      </div>

    </motion.section>
  );
};

export default OpeningCard;