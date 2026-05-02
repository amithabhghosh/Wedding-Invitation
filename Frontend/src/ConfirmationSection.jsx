import React from "react";
import { motion } from "framer-motion";
import image from "../public/hand.jpeg"
export const ConfirmationSection = () => {
  return (
      <motion.section
      initial={{ opacity: 0, y: 80 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 1 }}
      viewport={{ once: true }}
      className="confirmSection"
    >
      <h2>RSVP</h2>

      <p>
       We would appreciate your RSVP before May 27th.
      </p>
{/* 
      <button className="confirmBtn">RSVP Here</button> */}

      <div className="coupleImageWrap thirdImage">
        <img
          src="https://images.unsplash.com/photo-1525258946800-98cfd641d0de?q=80&w=1200&auto=format&fit=crop"
          alt="couple"

        // src={image}
      
        />
      </div>
<div className="websiteRemark">
  <p>
    For enquiries contact : <a href="tel:7909231660">
      +91 79092 31660
    </a>
  </p>
</div>

    </motion.section>
  )
}
