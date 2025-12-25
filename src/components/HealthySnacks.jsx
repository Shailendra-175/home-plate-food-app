import React from "react";
import { motion } from "framer-motion";

export default function HealthySnacksSlider() {
  const snacks = [
    "images/Flaxseeds.png",
    "images/TP- GIRL & BOY.png",
    "images/TP-GIRL.png",
    "images/TP-BOY.png",
    "images/Khakra.png",
    "images/Ariselu.png"
  ];

  return (
    <section className="healthy-snacks-section">
      <h2 className="snack-heading">Healthy Children’s Snacks</h2>

      <div className="slider-container" style={{ overflow: "hidden", width: "100%" }}>
        <motion.div
          className="slider"
          style={{ display: "flex", gap: "1rem" }}
          animate={{ x: [0, -300, 0] }}
          transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
        >
          {snacks.map((src, index) => (
            <motion.img
              key={index}
              src={src}
              alt="Healthy snack"
              style={{ width: "300px", borderRadius: "10px" }}
              whileHover={{ scale: 1.05 }}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
