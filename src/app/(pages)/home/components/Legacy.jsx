"use client";
import React from "react";

function Legacy() {
  return (
    <div className="bg-secondary pt-10">
      <div className="text-center mx-auto max-w-5xl py-10 flex flex-col">
        <div className="pb-6">
          <h2 className="text-6xl font-semibold text-primary">
            JIMMY SWAGGART'S{" "}
            <span className="uppercase font-light">Legacy</span>
          </h2>
        </div>
        <div className="text-lg">
          <p>
            For nearly 70 years, Brother Swaggart dedicated his life to
            preaching the gospel and proclaiming the message of the Cross to the
            nations. His voice, his songs, and his unwavering faith impacted
            countless lives around the world.{" "}
          </p>
          <p>
            As we honor his legacy, we invite you to share your memories,
            testimonies, and messages of love. Whether you were saved watching a
            broadcast, touched by his music, or simply inspired by his
            faith—your story is part of his legacy.{" "}
          </p>
        </div>
        <div className="bg-primary text-white my-10 p-30">
          <p className="font-semibold italic text-5xl">
            Visit the Legacy Wall to share your comments and condolences.
          </p>
            <h4 className="text-2xl text-primary py-10 px-10 bg-secondary flex justify-center mt-10">Watch The Service of Life Service</h4>
        </div>
      </div>
    </div>
  );
}

export default Legacy;
