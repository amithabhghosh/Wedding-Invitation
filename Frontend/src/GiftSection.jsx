import React from "react";
import { motion } from "framer-motion";
import { QRCodeCanvas } from "qrcode.react";
export const GiftSection = () => {


  const mapLink =
    "https://maps.app.goo.gl/bYKMhyfGWjQnFTL97?g_st=aw";
  return (
    <motion.section
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1 }}
      viewport={{ once: true }}
      className="giftSection"
    >
      <h2>Wedding Venue</h2>

      <p>
      The celebration of our union will take place at the following venue.
      </p>

      <div className="qrBox">
          <a
        href={mapLink}
        target="_blank"
        rel="noreferrer"
        className="realQR"
      ></a>
  <QRCodeCanvas
          value="https://maps.app.goo.gl/bYKMhyfGWjQnFTL97?g_st=aw"
          size={190}
          bgColor="#747a56"
          fgColor="#ffffff"
          level="H"
          includeMargin={true}
        />
  </div>

    </motion.section>
  )
}
