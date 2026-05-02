import React from "react";
import { motion } from "framer-motion";

const DetailsSection = () => {
  return (
    <motion.section
      initial={{ opacity: 0, y: 70 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 1 }}
      viewport={{ once: true }}
      className="card detailCard"
    >

      <img
        className="topPortrait"
        src="https://images.unsplash.com/photo-1522673607200-164d1b6ce486?q=80&w=1200&auto=format&fit=crop"
        alt=""
      />

      <div className="doubleImages">

        <img
          src="https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=1200&auto=format&fit=crop"
          alt=""
        />

        <img
          src="https://images.unsplash.com/photo-1520854221256-17451cc331bf?q=80&w=1200&auto=format&fit=crop"
          alt=""
        />

      </div>

      <div className="leaf smallLeaf"></div>

      <div className="sectionTitle">
        Wedding Ceremony
      </div>

      <div className="locationBox">
        <h3>St. Peter Church</h3>

        <p>Tarija Street & America Ave</p>

        <button>View location</button>
      </div>

      <div className="sectionTitle">
        Reception
      </div>

      <div className="locationBox">
        <h3>Padilla Garden</h3>

        <p>July 16 Street</p>

        <button>View location</button>
      </div>

      <div className="timelineTitle">
        EVENT TIMELINE
      </div>

      <div className="timeline">

        <div>10:30 AM - Welcome</div>

        <div>11:15 AM - Wedding</div>

        <div>12:15 PM - Photos</div>

        <div>12:45 PM - Lunch</div>

        <div>1:30 PM - Farewell</div>

      </div>

      <img
        className="bottomLarge"
        src="https://images.unsplash.com/photo-1522673607200-164d1b6ce486?q=80&w=1200&auto=format&fit=crop"
        alt=""
      />

      <div className="leaf leafCorner"></div>

    </motion.section>
  );
};

export default DetailsSection;