import React from "react";
import { motion } from "framer-motion";

export const CeremonySection = () => {
  return (
    <motion.section
  initial={{ opacity: 0, y: 80 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 1 }}
  viewport={{ once: true }}
  className="ceremonySection"
>
  <h2>Wedding Ceremony</h2>

  {/* Marriage Timing */}
  <div className="eventCard">
    <span className="eventLabel">Marriage</span>

    <h3>11:15 - 11:59 AM</h3>

    <p>Mavilayil Auditorium Cherumoodu</p>

    <small className="eventDate">
        Thursday, 28 May 2026
    </small>

    <button onClick={() =>
    window.open(
      "https://maps.app.goo.gl/bYKMhyfGWjQnFTL97?g_st=aw",
      "_blank"
    )
  }>View Location</button>
  </div>

  <div className="divider"></div>

  {/* Reception Timing */}
  <div className="eventCard">
    <span className="eventLabel">Reception</span>

    <h3>4:00 PM</h3>

    <p>Ambadi Auditorium,Perumpuzha</p>

    <small className="eventDate">
      Wednesday, 27 May 2026
    </small>

    <button  onClick={() =>
    window.open(
      "https://maps.app.goo.gl/1nQqyfGsTwA8pGdFA?g_st=aw",
      "_blank"
    )
  }>View Location</button>
  </div>

  <div className="coupleImageWrap secondImage">
    <img
      src="https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=1200&auto=format&fit=crop"
      alt="couple"
    />
  </div>
</motion.section>
  )
}
