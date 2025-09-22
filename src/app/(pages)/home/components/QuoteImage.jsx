"use client";
import React from "react";

function QuoteImage() {
  return (
    <div>
      <div className="relative min-h-screen flex items-center">
        <div className="absolute inset-0">
          <img
            className="absolute bg-cover bg-center bg-no-repeat w-[140vw] h-[100vh] bg-accent"
            src="./assets/old-bench.jpg"
          />
          <div className="absolute inset-0 bg-black/60"></div>
        </div>
        <div className="relative z-10 max-w-7xl mx-auto text-white px-4 sm:px-6 lg:px-8 py-20 text-start">
          <h1 className="text-5xl lg:text-7xl font-bold  mb-6 leading-tight">
            {'"'}Go ye into the world and make
            <span className="block">disciples of all nations.{'"'}</span>
          </h1>
          <h6 className="text-lg">Matthew 28:19</h6>
        </div>
      </div>
    </div>
  );
}

export default QuoteImage;
