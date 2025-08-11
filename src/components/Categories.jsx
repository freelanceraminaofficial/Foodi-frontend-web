import React from "react";
import SectionTitle from "../shared/sectionTitle";

const Categories = () => {
  return (
    <div className="text-center py-24">
      <SectionTitle
        subHeading="CUSTOMER FAVORITES"
        heading="Popular Categories"
        align="center"
      />
      <div className="flex flex-col md:flex-row justify-between items-center gap-8 mg:gap-0 mt-14">
        <div className="bg-white px-20 py-10 shadow-lg text-center space-y-1 rounded-[40px]">
          <img
            src="src/assets/Main-Dish.png"
            alt=""
            className="bg-green-200 rounded-full px-2 py-4 w-30 h-30"
          />
          <h3 className="text-2xl font-semibold">Main Dish</h3>
          <p className="text-md font-medium ">(86 dishes)</p>
        </div>
        <div className="bg-white px-20 py-10 shadow-lg text-center space-y-1 rounded-[40px]">
          <img
            src="src/assets/Break-Fast.png"
            alt=""
            className="bg-green-200 rounded-full px-2 py-4 w-30 h-30"
          />
          <h3 className="text-2xl font-semibold">Break Fast</h3>
          <p className="text-md font-medium ">(86 dishes)</p>
        </div>
        <div className="bg-white px-20 py-10 shadow-lg text-center space-y-1 rounded-[40px]">
          <img
            src="src/assets/Dessert.png"
            alt=""
            className="bg-green-200 rounded-full px-2 py-4 w-30 h-30"
          />
          <h3 className="text-2xl font-semibold">Dessert</h3>
          <p className="text-md font-medium ">(86 dishes)</p>
        </div>
        <div className="bg-white px-20 py-10 shadow-lg text-center space-y-1 rounded-[40px]">
          <img
            src="src/assets/Browser-All.png"
            alt=""
            className="bg-green-200 rounded-full px-2 py-4 w-30 h-30"
          />
          <h3 className="text-2xl font-semibold">Browser All</h3>
          <p className="text-md font-medium ">(86 dishes)</p>
        </div>
      </div>
    </div>
  );
};

export default Categories;
