import React from "react";
import { motion } from "framer-motion";
export const Timeline = () => {

const events = [
  "10:10 AM - Guest Welcome",
  "11:15 AM - Marriage Ceremony",
  "11:59 AM - Wedding Blessing",
  "12:15 PM - Couple Photo Session",
  "12:45 PM - Wedding Lunch",
  "1:30 PM - Farewell"
];
  return (
      <motion.section
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 1 }}
      viewport={{ once: true }}
      className="timelineSection"
    >
      <h2>Event Timeline</h2>

      <div className="timeline">
        {events.map((item, index) => (
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.15 }}
            viewport={{ once: true }}
            className="timelineItem"
            key={index}
          >
            <div className="circle"></div>
            <p>{item}</p>
          </motion.div>
        ))}
      </div>
    </motion.section>
  )
}
