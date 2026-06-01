import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

const Hero = () => {
  const [offsetY, setOffsetY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setOffsetY(window.pageYOffset);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <section className="relative overflow-hidden bg-[#f6f6f6] min-h-screen min-w-full flex items-center">
      
      {/* Background Layers */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-[15%] h-full w-[1px] bg-gray-200"></div>
        <div className="absolute top-0 left-[50%] h-full w-[1px] bg-gray-200"></div>
        <div className="absolute top-0 left-[85%] h-full w-[1px] bg-gray-200"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-20 w-full relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left Side */}
          <motion.div
            initial={{ opacity: 0, y: 80 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            <div className="flex items-center gap-4 mb-10">
              <div className="w-10 h-[2px] bg-blue-500"></div>

              <span className="uppercase tracking-[2px] text-blue-500 text-xs font-semibold">
                Premium Strategic Consultancy
              </span>
            </div>

            <motion.h1
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="font-serif text-black leading-[0.95] font-bold
              text-5xl md:text-6xl lg:text-7xl"
            >
              We Don’t Just
              <br />
              Market Brands.
              <br />
              We Make Them
              <br />
              Unforgettable.
            </motion.h1>

            <p className="mt-10 text-gray-600 text-lg max-w-full leading-relaxed">
              Strategic branding, business development, and digital
              experiences designed for ambitious brands ready to lead
              their category.
            </p>

            <div className="mt-12 flex flex-col sm:flex-row gap-5">
              <button className="bg-black text-white px-10 py-5 rounded-full uppercase tracking-widest text-sm font-semibold shadow-xl hover:scale-105 duration-300">
                Book Strategy Call
              </button>

              <button className="border border-gray-400 px-10 py-5 rounded-full uppercase tracking-widest text-sm font-semibold hover:bg-black hover:text-white duration-300">
                View Case Studies
              </button>
            </div>
          </motion.div>

          {/* Right Side */}
          <motion.div
            style={{
              transform: `translateY(${offsetY * 0.15}px)`
            }}
            className="relative flex justify-center"
          >
            {/* Glow */}
            <div className="absolute w-[100%] h-[90%] bg-white/50 blur-3xl rounded-full"></div>

            {/* Card */}
            <motion.div
              animate={{
                y: [0, -10, 0]
              }}
              transition={{
                duration: 5,
                repeat: Infinity
              }}
              className="relative bg-white p-4 rounded-[30px] shadow-2xl max-w-md"
            >
              <img
                src="https://res.cloudinary.com/djuqr3qlu/image/upload/v1780287593/No_spells_Just_smart_strategy_that_delivers___wilojl.jpg"
                alt="Luxury"
                className="w-full h-[650px] object-cover rounded-[20px]"
              />
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Floating Blur */}
      <div
        className="absolute top-1/2 left-1/2 w-[600px] h-[600px]
        bg-white/50 rounded-full blur-[150px]"
      />
    </section>
  );
};

export default Hero;