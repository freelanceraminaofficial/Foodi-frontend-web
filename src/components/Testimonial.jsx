import React from "react";
import SectionTitle from "../shared/sectionTitle";

const Testimonial = () => {
  return (
    <div className="flex flex-col md:flex-row items-center justify-between py-24 gap-10">
      {/* Left Section - Image + Background */}
      <div className="relative -inset-2 lg:inset-0">
        {/* Green curved background */}
        <div className="w-[300px] h-[270px] lg:w-[500px] lg:h-[392px] bg-green-400 rounded-[30px] rounded-t-[50%] absolute z-0 bottom-0 right-0.5 lg:right-auto" />

        {/* Main cafe image */}
        <div className="relative z-10">
          <img
            src="src/assets/chef.png"
            alt="Chef"
            className="w-80 lg:w-full mx-auto lg:mx-0"
          />
        </div>

        {/* Emoji 😋 */}
        <img
          src="src/assets/😋.png"
          alt="Smiley"
          className="absolute w-12 h-12 bottom-24 lg:bottom-48 -left-4 lg:-left-7 z-20"
        />

        {/* Emoji 🍕 */}
        <img
          src="src/assets/🍕.png"
          alt="Pizza"
          className="absolute w-12 h-12 -right-5 lg:-right-0 lg:left-[470px] bottom-18 lg:bottom-52 z-20"
        />
        <div className="absolute font-medium bg-white text-red-500 text-lg px-4 py-2 -right-8 -bottom-2 lg:-right-18 lg:-bottom-2 rounded-full rounded-tl-[10%] shadow-xl z-20">
          {/* Our Best Chef 😁 */}
          <img
            src="src/assets/Our Best Chef 😁.png"
            alt="Hot Spicy Food"
            className="w-24 sm:w-40 lg:w-44 "
          />
        </div>
      </div>

      {/* Right Section - Text */}
      <div className="max-w-lg space-y-8 text-center md:text-left lg:mt-12">
        <SectionTitle
          subHeading="TESTIMONIALS"
          heading="What Our Customers Say"
          highlight="About Us"
          description=" “I had the pleasure of dining at Foodi last night, and I'm still
          raving about the experience! The attention to detail in presentation
          and service was impeccable”"
          align="items-center lg:items-start text-center lg:text-left"
          headingWidth="w-80 lg:w-full"
          descriptionWidth="w-[95%] md:w-[500px]"
        />

        {/* Customer Info */}
        <div className="flex items-center gap-4 mt-6 justify-center md:justify-start relative">
          {/* First image */}
          <img
            src="src/assets/Mask group (5).png"
            alt="Customer"
            className="w-14 h-14 rounded-full object-cover mt-1"
          />

          {/* Container for stacked images */}
          <div className="relative w-14 h-[72px]">
            {" "}
            {/* Adjust height to fit vertical stack */}
            <img
              src="src/assets/Mask group (4).png"
              alt="Customer"
              className="w-14 h-14 rounded-full object-cover absolute top-2.5 -left-9 z-0"
            />
            <img
              src="src/assets/Mask group (3).png"
              alt="Customer"
              className="w-14 h-14 rounded-full object-cover absolute left-0 top-2.5 z-10"
            />
            {/* Hot spicy Food 🌶️ */}
          </div>

          {/* Text section */}
          <div>
            <h3 className="font-bold text-xl">Customer Feedback</h3>
            <div className="mt-2 flex items-center gap-2">
              <img
                src="src/assets/fi-sr-star.png"
                alt="star"
                className="w-5 h-5"
              />
              <p className="font-bold">4.9</p>
              <p className=" text-gray-500 font-semibold">(18.6k Reviews)</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Testimonial;
