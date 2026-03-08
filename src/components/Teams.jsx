import React from "react";
import Title from "./Title";
import { teamData } from "../assets/assets";
import { motion } from "motion/react";

const Teams = () => {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      className="flex flex-col items-center gap-8 px-4 sm:px-10 lg:px-20 xl:px-32 py-16 text-gray-800"
    >
      <Title
        title="Meet the Team"
        desc="A passionate team of digital experts dedicated to your brand success."
      />

      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4 w-full">
        {teamData.map((team, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: index * 0.06 }}
            viewport={{ once: true }}
            className="group flex flex-col items-center text-center p-4 rounded-lg
            bg-gradient-to-br from-white to-gray-50
            border border-gray-200
            shadow-sm
            hover:border-indigo-300
            hover:ring-1 hover:ring-indigo-200
            hover:-translate-y-0.5
            transition-all duration-300"
          >
            
            {/* Icon */}
            <div className="flex items-center justify-center w-9 h-9 rounded-full 
            bg-indigo-100 text-indigo-600 font-semibold text-sm mb-2
            group-hover:bg-indigo-600 group-hover:text-white
            transition-all duration-300">
              {team.title.charAt(0)}
            </div>

            {/* Department */}
            <h3 className="font-semibold text-sm">
              {team.name}
            </h3>

            {/* Role */}
            <p className="text-[11px] text-gray-500 mt-0.5">
              {team.title}
            </p>

            {/* Small Accent */}
            <div className="w-5 h-[2px] bg-indigo-500 mt-2 rounded-full 
            opacity-0 group-hover:opacity-100 transition duration-300"></div>

          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default Teams;