"use client";
import React from "react";

function About() {
  return (
    <div className="bg-primary py-12">
      <div className="flex justify-center items-center mx-auto max-w-7xl gap-x-2">
        <div>
          <img src="./assets/images-container.webp" alt="/" />
        </div>
        <div className="w-3xl pl-20">
          <h2 className="text-4xl capitalize text-secondary font-normal leading-12">
            Welcome to the official website of Evangelist Jimmy Swaggart!
          </h2>
          <p className="pt-4 text-lg text-secondary font-light">
            Welcome to the official website of Evangelist Jimmy Swaggart,
            containing details of the Family Worship Center and the SonLife
            Broadcasting Network, including direct links to the websites of
            Frances Swaggart, Evangelist Donnie Swaggart, Pastor Gabriel
            Swaggart and other extensions of the ministry. The website also
            contains our ‘Shop’, where you can make online purchases of JSM
            merchandise such as The Expositor’s Study Bibles, Music, Preaching &
            Teaching CD’s, DVD’s, Study Guides, Commentaries, and Books.
          </p>
        </div>
      </div>
    </div>
  );
}

export default About;
