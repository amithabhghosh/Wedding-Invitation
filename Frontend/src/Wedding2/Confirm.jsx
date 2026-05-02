import React from "react";
import { motion } from "framer-motion";

const ConfirmSection = () => {
  return (
    <motion.section
      initial={{ opacity: 0, y: 70 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 1 }}
      viewport={{ once: true }}
      className="card confirmCard"
    >

      <div className="leaf leafTopRight"></div>

      <div className="dressTitle">
        DRESS CODE
      </div>

      <div className="formalText">
        Formal
      </div>

      <div className="dressIcons">
        🤵 👗
      </div>

      <div className="giftTitle">
        GIFT SUGGESTION
      </div>

      <p className="giftText">
        Your presence at our wedding
        is the best gift.
      </p>

      <div className="qrFake">

        <div></div><div></div><div></div><div></div>
        <div></div><div></div><div></div><div></div>

        <div></div><div></div><div></div><div></div>
        <div></div><div></div><div></div><div></div>

      </div>

      <button className="greenBtn">
        Our Registry
      </button>

      <div className="confirmTitle">
        CONFIRM ATTENDANCE
      </div>

      <button className="greenBtn">
        Confirm here
      </button>

      <div className="adultText">
        Adults only wedding
      </div>

      <div className="thanksText">
        Thank You!
      </div>

      <div className="leaf leafBottomRight"></div>

    </motion.section>
  );
};

export default ConfirmSection;