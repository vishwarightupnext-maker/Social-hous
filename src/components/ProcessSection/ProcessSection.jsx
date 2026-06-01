import React from "react";
import { motion } from "framer-motion";

const processSteps = [
  {
    number: "01",
    title: "Research",
    description: "Audience psychology & market analysis.",
  },
  {
    number: "02",
    title: "Strategy",
    description: "Positioning & architecture.",
  },
  {
    number: "03",
    title: "Creative Direction",
    description: "Visual identity & storytelling.",
  },
  {
    number: "04",
    title: "Execution",
    description: "Omnichannel deployment.",
  },
  {
    number: "05",
    title: "Scale",
    description: "Performance & business growth.",
  },
];

const ProcessSection = () => {
  return (
    <section className="relative bg-[#f6f6f6] py-24 lg:py-36 overflow-hidden">
      {/* Background Grid */}
      <div className="absolute inset-0 opacity-30">
        <div className="grid grid-cols-6 h-full">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="border-r border-gray-200"></div>
          ))}
        </div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-24"
        >
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-black">
            How We Build Modern Brands.
          </h2>
        </motion.div>

        {/* Desktop Timeline */}
        <div className="hidden lg:block relative">
          <div className="absolute top-8 left-0 right-0 h-[1px] bg-gray-300"></div>

          <div className="grid grid-cols-5 gap-8">
            {processSteps.map((step, index) => (
              <motion.div
                key={index}
                initial={{
                  opacity: 0,
                  y: 60,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.15,
                }}
                viewport={{ once: true }}
                className="text-center relative"
              >
                {/* Circle */}
                <div
                  className="
                  w-16 h-16
                  mx-auto
                  rounded-full
                  bg-white
                  shadow-lg
                  border
                  border-gray-100
                  flex
                  items-center
                  justify-center
                  text-2xl
                  font-serif
                  font-bold
                  text-black
                  mb-8
                "
                >
                  {step.number}
                </div>

                <h3 className="font-serif text-2xl font-semibold text-black mb-3">
                  {step.title}
                </h3>

                <p className="text-gray-500 text-sm leading-relaxed max-w-[180px] mx-auto">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Mobile Timeline */}
        <div className="lg:hidden relative">
          <div className="absolute left-7 top-0 bottom-0 w-[2px] bg-gray-300"></div>

          <div className="space-y-12">
            {processSteps.map((step, index) => (
              <motion.div
                key={index}
                initial={{
                  opacity: 0,
                  x: -40,
                }}
                whileInView={{
                  opacity: 1,
                  x: 0,
                }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.1,
                }}
                viewport={{ once: true }}
                className="flex gap-6 relative"
              >
                {/* Circle */}
                <div
                  className="
                  w-14 h-14
                  rounded-full
                  bg-white
                  shadow-lg
                  border
                  border-gray-100
                  flex-shrink-0
                  flex
                  items-center
                  justify-center
                  text-lg
                  font-bold
                  font-serif
                  z-10
                "
                >
                  {step.number}
                </div>

                {/* Content */}
                <div className="pt-2">
                  <h3 className="font-serif text-2xl font-semibold text-black mb-2">
                    {step.title}
                  </h3>

                  <p className="text-gray-500 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;