import React from "react";
import { motion } from "framer-motion";

const AboutSection = () => {
  return (
    <section className="relative overflow-hidden bg-[#f6f6f6] py-24 lg:py-32">
      {/* Background Grid */}
      <div className="absolute inset-0 opacity-40">
        <div className="grid grid-cols-6 h-full">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="border-r border-gray-200" />
          ))}
        </div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 xl:gap-24 items-center">
          
          {/* Image Section */}
          <motion.div
            initial={{ opacity: 0, x: -80 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="overflow-hidden rounded-[28px] shadow-2xl">
              <img
                src="/about-strategy.jpg"
                alt="Strategy"
                className="w-full h-[500px] md:h-[650px] object-cover hover:scale-105 duration-700"
              />
            </div>

            {/* Floating Shadow */}
            <div className="absolute -bottom-8 left-10 right-10 h-10 bg-black/10 blur-2xl rounded-full" />
          </motion.div>

          {/* Content Section */}
          <motion.div
            initial={{ opacity: 0, x: 80 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
          >
            <h2
              className="
              font-serif
              text-4xl
              md:text-5xl
              lg:text-6xl
              font-bold
              leading-[1.1]
              text-black
              mb-10"
            >
              Visibility Isn’t the Win.
              <br />
              Relevance Is.
            </h2>

            <div className="space-y-8 text-gray-600 text-lg leading-relaxed">
              <p>
                In today’s saturated market, brands don’t struggle because
                they lack visibility — they struggle because they lack
                positioning.
              </p>

              <p>
                At Sozial Haus, every strategy is built through research,
                audience psychology, competitor analysis, and long-term
                business thinking.
              </p>

              <p className="font-semibold text-black text-2xl leading-snug pt-4">
                We create systems that make brands memorable,
                scalable, and commercially impactful.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;