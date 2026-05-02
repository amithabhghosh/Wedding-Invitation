import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

export const Countdown = () => {

     const targetDate = new Date("2026-05-28T11:15:00").getTime();

  const [timeLeft, setTimeLeft] = useState({});

  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date().getTime();
      const distance = targetDate - now;

      const days = Math.floor(distance / (1000 * 60 * 60 * 24));
      const hours = Math.floor(
        (distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
      );
      const minutes = Math.floor(
        (distance % (1000 * 60 * 60)) / (1000 * 60)
      );
      const seconds = Math.floor((distance % (1000 * 60)) / 1000);

      setTimeLeft({ days, hours, minutes, seconds });
    }, 1000);

    return () => clearInterval(interval);
  }, []);



  return (
     <motion.section
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 1 }}
      viewport={{ once: true }}
      className="countdownSection"
    >
      <h2>Countdown</h2>

      <div className="countdownBox">
        <div>
          <h3>{timeLeft.days}</h3>
          <span>Days</span>
        </div>

        <div>
          <h3>{timeLeft.hours}</h3>
          <span>Hours</span>
        </div>

        <div>
          <h3>{timeLeft.minutes}</h3>
          <span>Min</span>
        </div>

        <div>
          <h3>{timeLeft.seconds}</h3>
          <span>Sec</span>
        </div>
      </div>
    </motion.section>
  )
}
