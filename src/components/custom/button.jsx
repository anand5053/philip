import React from "react";
import { MdOutlineArrowOutward } from "react-icons/md";

const Button = () => {
  return (
    <div>
      <button className="relative overflow-hidden border-2 border-white text-white font-medium py-4 px-5 rounded-[10px] text-lg transition-all duration-300 group">
        {/* Expanding background circle from icon */}
        <span className="absolute right-6 top-1/2 -translate-y-1/2 w-10 h-10 bg-white rounded-full scale-0 group-hover:scale-[12] transition-transform duration-500 ease-out"></span>

        {/* Button content */}
        <span className="relative z-10 flex items-center space-x-4 gap-10 transition-colors duration-300 group-hover:text-black">
          <span className="text-[20px]">learn More</span>
          <MdOutlineArrowOutward className="text-black text-4xl bg-white rounded-full p-1 h-10 w-10 transition-colors duration-300 group-hover:bg-transparent group-hover:text-black" />
        </span>
      </button>
    </div>
  );
};

export default Button;
