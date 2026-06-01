import React from "react";
import { motion } from "framer-motion";
import { FiArrowRight } from "react-icons/fi";

const articles = [
  {
    category: "BRAND STRATEGY",
    title: "Why Most Rebrands Fail (And How to Ensure Yours Succeeds)",
    description:
      "A deep dive into the strategic missteps brands make when refreshing their identity, and the research-backed frameworks required for successful category leadership.",
    image: "/blog/blog-1.jpg",
    featured: true,
  },
  {
    category: "CULTURE",
    title: "The Economics of Community Building in 2024",
  },
  {
    category: "BUSINESS",
    title: "How to Measure the ROI of High-End Creative Production",
  },
];

const InsightsSection = () => {
  return (
    <section className="relative bg-[#f7f7f7] py-24 lg:py-32 overflow-hidden">
      {/* Background Grid */}
      <div className="absolute inset-0 opacity-30">
        <div className="grid grid-cols-6 h-full">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="border-r border-gray-200" />
          ))}
        </div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-16">
          <div>
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-black leading-[1.1]">
              Perspectives On
              <br />
              Branding & Growth.
            </h2>
          </div>

          <button className="group flex items-center gap-3 uppercase tracking-[2px] text-xs font-semibold text-black">
            Read All Insights
            <FiArrowRight className="group-hover:translate-x-2 duration-300" />
          </button>
        </div>

        {/* Layout */}
        <div className="grid lg:grid-cols-12 gap-8">
          
          {/* Featured Blog */}
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="lg:col-span-8"
          >
            <div className="bg-white rounded-[28px] overflow-hidden border border-gray-200 shadow-lg hover:shadow-2xl duration-500">
              
              <div className="overflow-hidden">
                <img
                  src={articles[0].image}
                  alt={articles[0].title}
                  className="
                    w-full
                    h-[250px]
                    md:h-[400px]
                    lg:h-[500px]
                    object-cover
                    hover:scale-105
                    duration-700
                  "
                />
              </div>

              <div className="p-8 lg:p-10">
                <p className="text-[11px] uppercase tracking-[3px] text-blue-500 font-bold mb-5">
                  {articles[0].category}
                </p>

                <h3 className="font-serif text-3xl md:text-4xl font-bold text-black mb-6 leading-tight">
                  {articles[0].title}
                </h3>

                <p className="text-gray-600 leading-relaxed text-lg">
                  {articles[0].description}
                </p>
              </div>
            </div>
          </motion.div>

          {/* Side Blogs */}
          <div className="lg:col-span-4 flex flex-col gap-8">
            {articles.slice(1).map((article, index) => (
              <motion.div
                key={index}
                initial={{
                  opacity: 0,
                  x: 50,
                }}
                whileInView={{
                  opacity: 1,
                  x: 0,
                }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.15,
                }}
                viewport={{ once: true }}
                className="
                  bg-white
                  rounded-[28px]
                  border
                  border-gray-200
                  p-8
                  lg:p-10
                  shadow-lg
                  hover:shadow-xl
                  duration-500
                  flex
                  flex-col
                  justify-between
                  min-h-[280px]
                "
              >
                <div>
                  <p className="text-[11px] uppercase tracking-[3px] text-red-500 font-bold mb-6">
                    {article.category}
                  </p>

                  <h3 className="font-serif text-2xl lg:text-3xl font-bold text-black leading-snug">
                    {article.title}
                  </h3>
                </div>

                <button className="group flex items-center gap-3 uppercase tracking-[2px] text-xs font-semibold text-gray-700 mt-10">
                  Read Article

                  <FiArrowRight
                    className="
                    group-hover:translate-x-2
                    duration-300
                  "
                  />
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default InsightsSection;