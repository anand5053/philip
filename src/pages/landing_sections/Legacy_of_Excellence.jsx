import React from "react";
import StudentCarousel from "@/components/custom/student-carousel";

const Legacy_of_Excellence = () => {
  return (
    <div className="container mx-auto py-10 px-10">
      <div className="mx-auto mt-0 md:mt-20">
        <div className="flex flex-col items-center justify-center">
          <h1 className="text-center text-3xl sm:text-5xl text-green-200">
            Legacy of Excellence
          </h1>
          <hr className="w-[20%] border-t-2 border-green-200 opacity-20 mx-auto mt-4" />
          <p className="m-5">A Decade of Individual Triumphs</p>
        </div>
        <StudentCarousel />
      </div>
    </div>
  );
};

export default Legacy_of_Excellence;
