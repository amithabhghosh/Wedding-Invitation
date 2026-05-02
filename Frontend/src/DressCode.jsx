import React from "react";
import { motion } from "framer-motion";
export const DressCode = () => {
  return (
    <motion.section
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 1 }}
      viewport={{ once: true }}
      className="dressSection"
    >
      <h2>Código de vestimenta</h2>

      <div className="dressIcons">
        <span>🤵</span>
        <span>👰</span>
      </div>

      <p>Elegante</p>
    </motion.section>
  )
}
