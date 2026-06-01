import React from "react";

const logos = [
  "/logos/indian-flower.png",
  "/logos/chappo.png",
  "/logos/wow-momo.png",
  "/logos/sppsilks.png",
  "/logos/svasti.png",
  "/logos/mani-maligai.png",
];

const BrandPartners = () => {
  return (
    <section className="relative overflow-hidden bg-[#f6f6f6] py-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        {/* Heading */}
        <div className="flex flex-col lg:flex-row lg:items-center gap-8 mb-20">
          <h3 className="text-xs md:text-sm uppercase tracking-[4px] text-gray-500 font-semibold whitespace-nowrap">
            Trusted By Brands Ready To Scale
          </h3>

          <div className="relative flex-1 overflow-hidden">
            <div className="flex marquee">
              {[...logos, ...logos].map((logo, index) => (
                <div
                  key={index}
                  className="flex-shrink-0 mx-4 md:mx-8"
                >
                  <div className="w-[100px] h-[100px] md:w-[120px] md:h-[120px] bg-white shadow-sm flex items-center justify-center">
                    <img
                      src={logo}
                      alt="brand"
                      className="max-w-[70%] max-h-[70%] object-contain"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-10 text-center">
          <div>
            <h2 className="text-4xl md:text-6xl font-serif font-bold">
              ₹100Cr+
            </h2>
            <p className="mt-3 text-xs uppercase tracking-[3px] text-gray-500">
              Revenue Growth
            </p>
          </div>

          <div>
            <h2 className="text-4xl md:text-6xl font-serif font-bold">
              20+
            </h2>
            <p className="mt-3 text-xs uppercase tracking-[3px] text-gray-500">
              Retail Outlets Scaled
            </p>
          </div>

          <div>
            <h2 className="text-4xl md:text-6xl font-serif font-bold">
              100K+
            </h2>
            <p className="mt-3 text-xs uppercase tracking-[3px] text-gray-500">
              Audience Growth
            </p>
          </div>

          <div>
            <h2 className="text-4xl md:text-6xl font-serif font-bold">
              50+
            </h2>
            <p className="mt-3 text-xs uppercase tracking-[3px] text-gray-500">
              Premium Brands
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BrandPartners;