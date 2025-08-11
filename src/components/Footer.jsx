import { useState } from "react";
import { FiFacebook, FiInstagram, FiTwitter, FiYoutube } from "react-icons/fi";
// import clsx from "clsx";

const Footer = () => {
  // const [activeIcon, setActiveIcon] = useState(() => {
  //   return localStorage.getItem("activeIcon") || "facebook";
  // });

  // useEffect(() => {
  //   localStorage.setItem("activeIcon", activeIcon);
  // }, [activeIcon]);

  // const iconClass = (name) =>
  //   clsx("p-3 rounded-full transition-all duration-300 cursor-pointer", {
  //     "bg-green-400 text-white": activeIcon === name,
  //     "hover:bg-green-400 hover:text-white bg-green-50": activeIcon !== name,
  //   });

  const [activeIcon, setActiveIcon] = useState("facebook");

  // useEffect(() => {
  //   const savedIcon = localStorage.getItem("activeIcon");
  //   if (savedIcon) {
  //     setActiveIcon(savedIcon);
  //   }
  // }, []);

  // const handleIconClick = (icon) => {
  //   setActiveIcon(icon);
  //   localStorage.setItem("activeIcon", icon);
  // };

  const iconClass = (icon) =>
    `p-3 rounded-full transition-all duration-300 cursor-pointer hover:bg-green-400 hover:text-white ${
      activeIcon === icon ? "bg-green-400 text-white" : "text-gray-600"
    }`;

  return (
    <>
      <div className="py-24 flex flex-col md:flex-row justify-between text-center md:text-left gap-8 md:gap-12">
        <div>
          <h1 className="text-3xl font-extrabold tracking-normal">
            <span className="bg-green-400 text-white px-2 rounded-lg">F</span>
            OODI
          </h1>
          <p className="text-gray-500 text-base md:text-xl my-8 font-medium leading-relaxed w-48 md:w-55 mx-auto lg:mx-0">
            Savor the artistry where every dish is a culinary masterpiece
          </p>
        </div>
        <div className="space-y-4">
          <h1 className="font-bold text-lg">Useful links</h1>
          <p className="text-gray-500 font-semibold text-md">About Us</p>
          <p className="text-gray-500 font-semibold text-md">Events</p>
          <p className="text-gray-500 font-semibold text-md">Blogs</p>
          <p className="text-gray-500 font-semibold text-md">FAQ</p>
        </div>
        <div className="space-y-4">
          <h1 className="font-bold text-lg">Main Menu</h1>
          <p className="text-gray-500 font-semibold text-md">Home</p>
          <p className="text-gray-500 font-semibold text-md">Others</p>
          <p className="text-gray-500 font-semibold text-md">Menus</p>
          <p className="text-gray-500 font-semibold text-md">Reservation</p>
        </div>
        <div className="space-y-4">
          <h1 className="font-bold text-lg">Contact Us</h1>
          <p className="text-gray-500 font-semibold text-md">
            example@email.com
          </p>
          <p className="text-gray-500 font-semibold text-md">+64 958 248 966</p>
          <p className="text-gray-500 font-semibold text-md">Social media</p>
        </div>
      </div>
      <div className="flex flex-col md:flex-row items-center justify-between max-w-3xl pb-10 gap-4 md:gap-0">
        {/* Social Icons */}
        <div className="flex gap-3">
          <div
            onClick={() => setActiveIcon("facebook")}
            className={iconClass("facebook")}
          >
            <FiFacebook className="text-2xl" />
          </div>
          <div
            onClick={() => setActiveIcon("instagram")}
            className={iconClass("instagram")}
          >
            <FiInstagram className="text-2xl" />
          </div>
          <div
            onClick={() => setActiveIcon("twitter")}
            className={iconClass("twitter")}
          >
            <FiTwitter className="text-2xl" />
          </div>
          <div
            onClick={() => setActiveIcon("youtube")}
            className={iconClass("youtube")}
          >
            <FiYoutube className="text-2xl" />
          </div>
        </div>

        {/* Copyright */}
        <div>
          <p className="text-gray-500 font-semibold text-md ">
            Copyright © 2023 Dscode | All rights reserved
          </p>
        </div>
      </div>
    </>
  );
};

export default Footer;
