import React from "react";
import { motion } from "framer-motion";
import "./CalenderSection.css";

export const CalenderSetion = () => {


    const days = ["S", "M", "T", "W", "T", "F", "S"];

  const dates = [
    "", "", "", "", "", 
    1, 2,
    3, 4, 5, 6, 7, 8, 9,
    10, 11, 12, 13, 14, 15, 16,
    17, 18, 19, 20, 21, 22, 23,
    24, 25, 26, 27, 28, 29, 30,
    31
  ];

  return (
     <motion.section
      initial={{ opacity: 0, y: 70 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 1 }}
      viewport={{ once: true }}
      className="calendarSection"
    >
      <p className="calendarSub">SAVE THE DATE</p>

      <h2 className="calendarTitle">May 2026</h2>

      {/* DAYS */}
      <div className="calendarDays">
        {days.map((day, index) => (
          <span key={index}>{day}</span>
        ))}
      </div>

      {/* DATES */}
      <div className="calendarGrid">
        {dates.map((date, index) => (
          <div
            key={index}
            className={`calendarDate ${
              date === 28 ? "activeDate" : ""
            }`}
          >
            {date}
          </div>
        ))}
      </div>

      <div className="calendarBottomText">
        <h3>28</h3>

        <p>
          Thursday <br />
          Wedding Day
        </p>
      </div>
    </motion.section>
  )
}
