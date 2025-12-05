import React from "react";

const Hero = () => {
  return (
    <div className="w-full min-h-fit flex flex-col items-center bg-white py-20">

      {/* LEFT aligned heading outside the box */}
      <div className="w-full max-w-[1300px] px-16">
        <h1 className="text-4xl font-normal mb-10 text-left">
          Lets Build This
        </h1>
      </div>

      {/* Box */}
      <div className="w-full max-w-[1200px] px-16 bg-purple-50 p-16 rounded-2xl shadow">
        <h2 className="text-5xl font-bold text-center">
          Build Beautiful UIs <span className="text-purple-600">Fast</span>
        </h2>

        <p className="text-center text-gray-600 mt-4">
          Tailwind + React makes web design unbelievably fast.
          Style everything using small, reusable utility classes.
        </p>

        <div className="flex justify-center mt-8">
          <button className="bg-purple-600 text-white py-3 px-8 rounded-xl hover:bg-purple-900">
            Get Started
          </button>
        </div>
      </div>
    </div>
  );
};

export default Hero;
