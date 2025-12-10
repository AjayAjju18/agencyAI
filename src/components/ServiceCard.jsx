import React, { useState, useRef } from "react";
import { motion } from "motion/react";

const ServiceCard = ({ service, index }) => {
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [hovered, setHovered] = useState(false);
  const cardRef = useRef(null);

  const getBorderGlow = () => {
    if (!cardRef.current) return "";

    const rect = cardRef.current.getBoundingClientRect();
    const { x, y } = pos;
    const edgeOffset = 30;

    if (y < edgeOffset)
      return "border-t-[3px] border-primary shadow-[0_-6px_14px_rgba(120,70,255,0.6)]";

    if (x > rect.width - edgeOffset)
      return "border-r-[3px] border-primary shadow-[6px_0_14px_rgba(120,70,255,0.6)]";

    if (y > rect.height - edgeOffset)
      return "border-b-[3px] border-primary shadow-[0_6px_14px_rgba(120,70,255,0.6)]";

    if (x < edgeOffset)
      return "border-l-[3px] border-primary shadow-[-6px_0_14px_rgba(120,70,255,0.6)]";

    return "border border-gray-300 dark:border-gray-700";
  };

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.2 }}
      viewport={{ once: true }}
      className="relative max-w-lg m-4 rounded-xl bg-white dark:bg-gray-900 cursor-pointer transition-all duration-300"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => {
        setHovered(false);
        setPos({ x: 0, y: 0 });
      }}
      onMouseMove={(e) =>
        setPos({
          x: e.nativeEvent.offsetX,
          y: e.nativeEvent.offsetY,
        })
      }
    >
      <div
        className={`absolute inset-0 rounded-xl pointer-events-none transition-all duration-200 ${
          hovered ? getBorderGlow() : "border border-gray-300 dark:border-gray-700"
        }`}
      />

      <div className="flex items-center gap-8 p-8 relative z-10">
        <div className="bg-gray-100 dark:bg-gray-700 rounded-full">
          <img src={service.icon} className="w-20 p-2 rounded-full" alt="" />
        </div>

        <div>
          <h3 className="font-bold">{service.title}</h3>
          <p className="text-sm mt-2 opacity-70">{service.description}</p>
        </div>
      </div>
    </motion.div>
  );
};

export default ServiceCard;
