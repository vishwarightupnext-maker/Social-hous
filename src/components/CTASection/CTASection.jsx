import React from "react";
import { motion } from "framer-motion";
import { FiArrowRight } from "react-icons/fi";

const CTASection = () => {
  return (
    <section className="relative bg-black overflow-hidden py-24 lg:py-36">
      
      {/* Background Gradient */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-black via-[#050505] to-black"></div>

        {/* Glow Effect */}
        <div className="absolute top-1/2 left-1/2 w-[600px] h-[600px] -translate-x-1/2 -translate-y-1/2 bg-white/[0.02] rounded-full blur-3xl"></div>
      </div>

      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-[0.03]">
        <div className="grid grid-cols-6 h-full">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="border-r border-white"></div>
          ))}
        </div>
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        
        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="
            font-serif
            text-white
            text-5xl
            md:text-6xl
            lg:text-7xl
            font-bold
            leading-[1.1]
            mb-8
          "
        >
          Ready To Build A Brand
          <br />
          That Actually Matters?
        </motion.h2>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          viewport={{ once: true }}
          className="
            text-gray-400
            text-lg
            md:text-xl
            max-w-2xl
            mx-auto
            leading-relaxed
            mb-12
          "
        >
          Let's create a brand experience built for long-term
          relevance, authority, and growth.
        </motion.p>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          viewport={{ once: true }}
          className="
            flex
            flex-col
            sm:flex-row
            items-center
            justify-center
            gap-5
          "
        >
          {/* Primary Button */}
          <button
            className="
              group
              bg-white
              text-black
              px-10
              py-5
              rounded-full
              uppercase
              tracking-[2px]
              text-sm
              font-semibold
              hover:scale-105
              transition-all
              duration-300
              min-w-[260px]
            "
          >
            Start Your Project
          </button>

          {/* Secondary Button */}
          <button
            className="
              group
              border
              border-white/20
              text-white
              px-10
              py-5
              rounded-full
              uppercase
              tracking-[2px]
              text-sm
              font-semibold
              hover:bg-white
              hover:text-black
              transition-all
              duration-300
              min-w-[260px]
              flex
              items-center
              justify-center
              gap-3
            "
          >
            Schedule Consultation

            <FiArrowRight
              className="
                group-hover:translate-x-1
                transition-all
                duration-300
              "
            />
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default CTASection;