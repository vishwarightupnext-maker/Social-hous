import React from "react";
import { motion } from "framer-motion";
import { FiArrowRight } from "react-icons/fi";

const caseStudies = [
  {
    tag: "BRAND TRANSFORMATION",
    color: "text-red-500",
    title: "Indian Flower",
    image: "/case-study-1.jpg",
    description:
      "Repositioning a heritage floral brand for modern luxury retail, resulting in massive audience expansion and premium category leadership.",
    stat1: "₹20Cr → ₹100Cr",
    statLabel1: "REVENUE GROWTH",
    stat2: "100K+",
    statLabel2: "AUDIENCE GROWTH",
  },
  {
    tag: "RETAIL SCALABILITY",
    color: "text-blue-500",
    title: "CHAPPO",
    image: "/case-study-2.jpg",
    description:
      "Architecting a scalable brand system that enabled rapid expansion across premium tier-1 retail locations while maintaining luxury positioning.",
    stat1: "20+",
    statLabel1: "NEW OUTLETS",
    stat2: "300%",
    statLabel2: "FOOTFALL INCREASE",
  },
];

const CaseStudies = () => {
  return (
    <section className="relative bg-[#f6f6f6] py-24 lg:py-32 overflow-hidden">
      
      {/* Background Grid */}
      <div className="absolute inset-0 opacity-40">
        <div className="grid grid-cols-6 h-full">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="border-r border-gray-200" />
          ))}
        </div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        
        {/* Heading */}
        <div className="text-center mb-24">
          <p className="uppercase tracking-[3px] text-[11px] text-blue-500 font-semibold mb-4">
            Proof Beyond Promises
          </p>

          <h2 className="font-serif text-5xl md:text-6xl font-bold text-black">
            Real Business Impact.
          </h2>
        </div>

        {/* Case Studies */}
        <div className="space-y-24">
          {caseStudies.map((item, index) => (
            <motion.div
              key={index}
              initial={{
                opacity: 0,
                y: 80,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{ once: true }}
              transition={{
                duration: 0.8,
              }}
              className="
                grid
                lg:grid-cols-2
                gap-12
                lg:gap-20
                items-center
              "
            >
              {/* Image */}
              <motion.div
                whileHover={{
                  scale: 1.02,
                }}
                className="
                  overflow-hidden
                  rounded-[24px]
                  shadow-2xl
                "
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="
                    w-full
                    h-[350px]
                    md:h-[500px]
                    lg:h-[600px]
                    object-cover
                    transition-all
                    duration-700
                    hover:scale-105
                  "
                />
              </motion.div>

              {/* Content */}
              <div>
                <p
                  className={`
                    ${item.color}
                    text-[11px]
                    uppercase
                    tracking-[2px]
                    font-bold
                    mb-4
                  `}
                >
                  {item.tag}
                </p>

                <h3 className="font-serif text-4xl md:text-5xl font-bold mb-6 text-black">
                  {item.title}
                </h3>

                <p className="text-gray-600 leading-relaxed text-lg mb-10 max-w-lg">
                  {item.description}
                </p>

                {/* Stats */}
                <div className="flex gap-10 mb-10 flex-wrap">
                  <div>
                    <h4 className="font-serif text-3xl font-bold text-black">
                      {item.stat1}
                    </h4>

                    <p className="text-[10px] tracking-[2px] text-gray-500 uppercase mt-1">
                      {item.statLabel1}
                    </p>
                  </div>

                  <div>
                    <h4 className="font-serif text-3xl font-bold text-black">
                      {item.stat2}
                    </h4>

                    <p className="text-[10px] tracking-[2px] text-gray-500 uppercase mt-1">
                      {item.statLabel2}
                    </p>
                  </div>
                </div>

                {/* Button */}
                <button
                  className="
                    group
                    flex
                    items-center
                    gap-3
                    uppercase
                    tracking-[2px]
                    text-xs
                    font-semibold
                    text-black
                  "
                >
                  Read Full Case Study

                  <FiArrowRight
                    className="
                      transition-all
                      duration-300
                      group-hover:translate-x-2
                    "
                  />
                </button>

                <div className="w-44 h-[1px] bg-gray-300 mt-4"></div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CaseStudies;