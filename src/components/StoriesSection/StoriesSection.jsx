import React from "react";
import { motion } from "framer-motion";
import { FiPlay } from "react-icons/fi";

const stories = [
  {
    id: 1,
    title: "The Future of Luxury",
    category: "BRAND FILM",
    image: "/videos/luxury-film.jpg",
    large: true,
  },
  {
    id: 2,
    title: "Creative Production",
    category: "BEHIND THE SCENES",
    image: "/videos/studio-1.jpg",
  },
  {
    id: 3,
    title: "Campaign Launch",
    category: "COMMERCIAL",
    image: "/videos/studio-2.jpg",
  },
];

const StoriesSection = () => {
  return (
    <section className="bg-black py-24 lg:py-32 overflow-hidden relative">
      {/* Background Grid */}
      <div className="absolute inset-0 opacity-[0.03]">
        <div className="grid grid-cols-6 h-full">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="border-r border-white"></div>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-16 lg:mb-24"
        >
          <h2 className="font-serif text-white text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.05] max-w-3xl">
            Stories That Move
            <br />
            Brands Forward.
          </h2>
        </motion.div>

        {/* Content */}
        <div className="grid lg:grid-cols-12 gap-8">
          
          {/* Featured Video */}
          <motion.div
            initial={{ opacity: 0, x: -80 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-8"
          >
            <div className="group relative overflow-hidden rounded-[28px]">
              
              <img
                src={stories[0].image}
                alt={stories[0].title}
                className="w-full h-[350px] md:h-[500px] lg:h-[620px] object-cover transition duration-700 group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-black/30"></div>

              {/* Play Button */}
              <div className="absolute inset-0 flex items-center justify-center">
                <button
                  className="
                  w-24 h-24
                  rounded-full
                  bg-white/15
                  backdrop-blur-xl
                  border border-white/30
                  flex items-center justify-center
                  text-white
                  transition-all duration-300
                  hover:scale-110
                "
                >
                  <FiPlay size={34} />
                </button>
              </div>

              {/* Content */}
              <div className="absolute left-8 bottom-8">
                <p className="text-xs tracking-[3px] text-white uppercase mb-3">
                  {stories[0].category}
                </p>

                <h3 className="font-serif text-3xl md:text-4xl font-bold text-white">
                  {stories[0].title}
                </h3>
              </div>
            </div>
          </motion.div>

          {/* Side Videos */}
          <div className="lg:col-span-4 flex flex-col gap-8">
            {stories.slice(1).map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: 80 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{
                  duration: 0.7,
                  delay: index * 0.2,
                }}
                viewport={{ once: true }}
                className="group relative overflow-hidden rounded-[24px]"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="
                    w-full
                    h-[250px]
                    lg:h-[295px]
                    object-cover
                    transition
                    duration-700
                    group-hover:scale-105
                  "
                />

                <div className="absolute inset-0 bg-black/35"></div>

                {/* Play */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <button
                    className="
                    w-20 h-20
                    rounded-full
                    bg-white/15
                    backdrop-blur-lg
                    border border-white/30
                    flex items-center justify-center
                    text-white
                    hover:scale-110
                    transition-all
                    duration-300
                  "
                  >
                    <FiPlay size={28} />
                  </button>
                </div>

                <div className="absolute bottom-6 left-6">
                  <p className="text-[10px] tracking-[2px] uppercase text-white mb-2">
                    {item.category}
                  </p>

                  <h3 className="font-serif text-xl text-white font-semibold">
                    {item.title}
                  </h3>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default StoriesSection;