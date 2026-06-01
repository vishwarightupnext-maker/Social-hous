import React from "react";
import {
  FiTarget,
  FiTrendingUp,
  FiGlobe,
  FiCamera,
  FiVolume2,
  FiDisc,
  FiArrowRight,
} from "react-icons/fi";
import { motion } from "framer-motion";

const services = [
  {
    icon: <FiTarget />,
    title: "Brand Strategy",
    description:
      "Positioning, architecture, and identity design for category leadership.",
  },
  {
    icon: <FiTrendingUp />,
    title: "Business Development",
    description:
      "Growth modeling and scalable business systems that drive revenue.",
  },
  {
    icon: <FiGlobe />,
    title: "Digital Marketing",
    description:
      "Omnichannel presence and digital authority built on audience psychology.",
  },
  {
    icon: <FiCamera />,
    title: "Creative Production",
    description:
      "Cinematic storytelling and high-end editorial asset creation.",
  },
  {
    icon: <FiVolume2 />,
    title: "Campaign Management",
    description:
      "Unforgettable brand activations, product launches, and narratives.",
  },
  {
    icon: <FiDisc />,
    title: "Performance Marketing",
    description:
      "Data-driven campaigns built strictly for measurable ROI and scale.",
  },
];

const ServicesSection = () => {
  return (
    <section className="bg-black text-white py-24 lg:py-32 relative overflow-hidden">
      
      {/* Background Grid */}
      <div className="absolute inset-0 opacity-[0.04]">
        <div className="grid grid-cols-6 h-full">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="border-r border-white" />
          ))}
        </div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="max-w-3xl mb-20"
        >
          <h2 className="font-serif text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.05]">
            Built For Brands Ready
            <br />
            To Scale.
          </h2>

          <p className="mt-8 text-gray-400 text-lg max-w-xl leading-relaxed">
            Strategy-first services designed to create relevance,
            authority, and long-term growth.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: index * 0.1,
              }}
              viewport={{ once: true }}
              whileHover={{
                y: -10,
              }}
              className="
                bg-gradient-to-b
                from-[#151515]
                to-[#111111]
                border
                border-[#262626]
                rounded-[28px]
                p-8
                flex
                flex-col
                min-h-[320px]
                group
                transition-all
                duration-500
                hover:border-[#404040]
                hover:shadow-[0_20px_80px_rgba(255,255,255,0.04)]
              "
            >
              {/* Icon */}
              <div
                className="
                w-14 h-14
                rounded-full
                bg-[#252525]
                border border-[#333]
                flex items-center justify-center
                text-yellow-400
                text-xl
                mb-8
              "
              >
                {service.icon}
              </div>

              <h3 className="font-serif text-3xl font-semibold mb-4">
                {service.title}
              </h3>

              <p className="text-gray-400 leading-relaxed mb-10">
                {service.description}
              </p>

              <div className="mt-auto">
                <div className="h-px bg-[#262626] mb-6" />

                <button className="flex items-center justify-between w-full text-xs uppercase tracking-[2px] text-white font-semibold">
                  View Case Studies

                  <FiArrowRight
                    className="
                    group-hover:translate-x-2
                    duration-300
                  "
                  />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;