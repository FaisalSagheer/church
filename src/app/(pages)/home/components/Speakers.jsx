"use client";
import { Button } from "@/components/ui/button";
import React from "react";

function Speakers() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          className="absolute bg-cover bg-center bg-no-repeat w-[140vw] h-[158vh] bg-accent"
          src="./assets/seminar.jpg"
        />
        <div className="absolute inset-0 bg-primary/90"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto py-20">
        <div className="text-center">
          <div>
            {/* <div className="inline-flex items-center bg-black text-background px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Star className="h-4 w-4 mr-2" />
              #1 Rated Shoe Shop
            </div> */}

            <h1 className="text-5xl lg:text-7xl font-bold text-white mb-6 leading-tight">
              Our Speakers
            </h1>
            <p className="text-white font-semibold px-44 pb-16">
              Lorem ipsum dolor sit amet, consectetur adipisicing elit.
              Dignissimos veniam neque magnam, quos molestias iusto
              necessitatibus, laborum obcaecati, iure debitis recusandae vitae
              ea.
            </p>
            <div className="flex justify-center">

            <div className="grid grid-cols-1 md:grid-cols-2 gap-18">
              <div className="w-96 text-center flex flex-col justify-center items-center">
                <img
                  src="./assets/old-bench.jpg"
                  className="rounded-t-lg"
                  alt="/"
                />
                <div className="bg-secondary rounded-b-2xl pt-6 pb-4">
                  <h4 className="text-2xl capitalize text-primary">
                    Jimmy Swaggart
                  </h4>
                  <p className="pt-4 text-sm px-4">
                    Through powerful preaching, music, and outreach, Jimmy
                    Swaggart has been a beacon of hope for millions worldwide.
                    For over six decades, Jimmy Swaggart has faithfully
                    proclaimed the Message of the Cross, transforming lives and
                    strengthening relationships through the transformative power
                    of God's love.
                  </p>
                  <div className="flex justify-center items-center font-light mt-6">
                    <Button className="text-sm">Learn More</Button>
                  </div>
                </div>
              </div>

              <div className="w-96 text-center flex flex-col justify-center items-center">
                <img
                  src="./assets/old-bench.jpg"
                  className="rounded-t-lg"
                  alt="/"
                />
                <div className="bg-secondary rounded-b-2xl pt-6 pb-4">
                  <h4 className="text-2xl capitalize text-primary">
                    Jimmy Swaggart
                  </h4>
                  <p className="pt-4 text-sm px-4">
                    Through powerful preaching, music, and outreach, Jimmy
                    Swaggart has been a beacon of hope for millions worldwide.
                    For over six decades, Jimmy Swaggart has faithfully
                    proclaimed the Message of the Cross, transforming lives and
                    strengthening relationships through the transformative power
                    of God's love.
                  </p>
                  <div className="flex justify-center items-center font-light mt-6">
                    <Button className="text-sm">Learn More</Button>
                  </div>
                </div>
              </div>

              <div className="w-96 text-center flex flex-col justify-center items-center">
                <img
                  src="./assets/old-bench.jpg"
                  className="rounded-t-lg"
                  alt="/"
                />
                <div className="bg-secondary rounded-b-2xl pt-6 pb-4">
                  <h4 className="text-2xl capitalize text-primary">
                    Jimmy Swaggart
                  </h4>
                  <p className="pt-4 text-sm px-4">
                    Through powerful preaching, music, and outreach, Jimmy
                    Swaggart has been a beacon of hope for millions worldwide.
                    For over six decades, Jimmy Swaggart has faithfully
                    proclaimed the Message of the Cross, transforming lives and
                    strengthening relationships through the transformative power
                    of God's love.
                  </p>
                  <div className="flex justify-center items-center font-light mt-6">
                    <Button className="text-sm">Learn More</Button>
                  </div>
                </div>
              </div>

              <div className="w-96 text-center flex flex-col justify-center items-center">
                <img
                  src="./assets/old-bench.jpg"
                  className="rounded-t-lg"
                  alt="/"
                />
                <div className="bg-secondary rounded-b-2xl pt-6 pb-4">
                  <h4 className="text-2xl capitalize text-primary">
                    Jimmy Swaggart
                  </h4>
                  <p className="pt-4 text-sm px-4">
                    Through powerful preaching, music, and outreach, Jimmy
                    Swaggart has been a beacon of hope for millions worldwide.
                    For over six decades, Jimmy Swaggart has faithfully
                    proclaimed the Message of the Cross, transforming lives and
                    strengthening relationships through the transformative power
                    of God's love.
                  </p>
                  <div className="flex justify-center items-center font-light mt-6">
                    <Button className="text-sm">Learn More</Button>
                  </div>
                </div>
              </div>

            </div>
            </div>

            {/* Stats */}
            {/* <div className="grid grid-cols-3 gap-8">
              <div className="text-center">
                <div className="flex items-center justify-center mb-2">
                  <Users className="h-8 w-8 text-orange-500 mr-2" />
                  <span className="text-3xl font-bold text-white">5K+</span>
                </div>
                <p className="text-gray-400">Active Members</p>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center mb-2">
                  <Trophy className="h-8 w-8 text-orange-500 mr-2" />
                  <span className="text-3xl font-bold text-white">15+</span>
                </div>
                <p className="text-gray-400">Expert Trainers</p>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center mb-2">
                  <Star className="h-8 w-8 text-orange-500 mr-2" />
                  <span className="text-3xl font-bold text-white">4.9</span>
                </div>
                <p className="text-gray-400">Rating</p>
              </div>
            </div> */}
          </div>

          {/* <div className="hidden lg:block">
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
              <h3 className="text-2xl font-bold text-white mb-6">
                Quick Start Membership
              </h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-white/10 rounded-lg">
                  <span className="text-white">Monthly Plan</span>
                  <span className="text-orange-500 font-bold">$49/mo</span>
                </div>
                <div className="flex items-center justify-between p-4 bg-orange-500 rounded-lg">
                  <span className="text-white">Annual Plan</span>
                  <span className="text-white font-bold">$39/mo</span>
                </div>
                <button className="w-full bg-white text-gray-900 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-300">
                  Get Started Today
                </button>
              </div>
            </div>
          </div> */}
        </div>
      </div>
    </section>
  );
}

export default Speakers;
