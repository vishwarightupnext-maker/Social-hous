import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { RiDoubleQuotesL } from "react-icons/ri";

const testimonials = [
  {
    id: 1,
    name: "Rajesh Verma",
    role: "Founder, CHAPPO",
    image: "/clients/client1.jpg",
    note: "/testimonials/note1.jpg",
    text: "Sozial Haus transformed our brand positioning completely. Their strategic thinking helped us scale faster than expected.",
  },
  {
    id: 2,
    name: "Anjali Desai",
    role: "CEO, Indian Flower",
    image: "/clients/client2.jpg",
    note: "/testimonials/note2.jpg",
    text: "Working with the team was exceptional. Every decision was backed by research and commercial impact.",
  },
  {
    id: 3,
    name: "Vikram Singh",
    role: "Director, PMJ Jewels",
    image: "/clients/client3.jpg",
    note: "/testimonials/note3.jpg",
    text: "A rare agency that understands both branding and business growth. The results exceeded expectations.",
  },
];

const TestimonialSection = () => {
  const [current, setCurrent] = useState(1);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % testimonials.length);
  };

  const prevSlide = () => {
    setCurrent(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length
    );
  };

  return (
    <section className="bg-[#f6f6f6] py-24 lg:py-32 relative overflow-hidden">
      
      {/* Background Grid */}
      <div className="absolute inset-0 opacity-30">
        <div className="grid grid-cols-6 h-full">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="border-r border-gray-200"></div>
          ))}
        </div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        
        {/* Heading */}
        <div className="text-center mb-20">
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-black">
            What Our Clients Say.
          </h2>
        </div>

        {/* Desktop */}
        <div className="hidden lg:flex items-center justify-center gap-8">
          {testimonials.map((item, index) => {
            const isCenter = index === current;

            return (
              <motion.div
                key={item.id}
                animate={{
                  scale: isCenter ? 1 : 0.9,
                  opacity: isCenter ? 1 : 0.6,
                }}
                transition={{ duration: 0.4 }}
                className={`
                  bg-white
                  rounded-[28px]
                  border
                  border-gray-200
                  shadow-xl
                  p-8
                  w-[380px]
                  cursor-pointer
                `}
                onClick={() => setCurrent(index)}
              >
                <RiDoubleQuotesL
                  size={40}
                  className="text-gray-300 mb-6"
                />

                <div className="overflow-hidden rounded-xl mb-8">
                  <img
                    src={item.note}
                    alt={item.name}
                    className="w-full h-32 object-cover"
                  />
                </div>

                <p className="text-gray-600 leading-relaxed mb-8">
                  {item.text}
                </p>

                <div className="border-t border-gray-100 pt-6 flex items-center gap-4">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />

                  <div>
                    <h4 className="font-semibold text-black">
                      {item.name}
                    </h4>

                    <p className="text-xs uppercase tracking-[2px] text-gray-500">
                      {item.role}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Mobile Slider */}
        <div className="lg:hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={testimonials[current].id}
              initial={{ opacity: 0, x: 80 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -80 }}
              className="bg-white rounded-[24px] p-6 shadow-xl"
            >
              <RiDoubleQuotesL
                size={40}
                className="text-gray-300 mb-6"
              />

              <img
                src={testimonials[current].note}
                alt=""
                className="rounded-xl mb-6"
              />

              <p className="text-gray-600 mb-8 leading-relaxed">
                {testimonials[current].text}
              </p>

              <div className="border-t border-gray-100 pt-5 flex items-center gap-4">
                <img
                  src={testimonials[current].image}
                  alt=""
                  className="w-12 h-12 rounded-full object-cover"
                />

                <div>
                  <h4 className="font-semibold">
                    {testimonials[current].name}
                  </h4>

                  <p className="text-xs uppercase tracking-[2px] text-gray-500">
                    {testimonials[current].role}
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Controls */}
          <div className="flex justify-center gap-4 mt-8">
            <button
              onClick={prevSlide}
              className="w-12 h-12 rounded-full bg-white shadow-lg flex items-center justify-center"
            >
              <FiChevronLeft />
            </button>

            <button
              onClick={nextSlide}
              className="w-12 h-12 rounded-full bg-white shadow-lg flex items-center justify-center"
            >
              <FiChevronRight />
            </button>
          </div>
        </div>

        {/* Desktop Controls */}
        <div className="hidden lg:flex justify-center gap-4 mt-12">
          <button
            onClick={prevSlide}
            className="w-14 h-14 rounded-full bg-white shadow-lg hover:scale-105 transition"
          >
            <FiChevronLeft className="mx-auto text-xl" />
          </button>

          <button
            onClick={nextSlide}
            className="w-14 h-14 rounded-full bg-white shadow-lg hover:scale-105 transition"
          >
            <FiChevronRight className="mx-auto text-xl" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default TestimonialSection;