"use client";
import React from "react";
import Hero from "./components/Hero";
import Legacy from "./components/Legacy";
import Speakers from "./components/Speakers";
import Quote from "./components/Quote";
import About from "./components/About";
import { Blog } from "@/components/common/Blog";
import Navbar from "@/components/common/Navbar";
import NewsLetter from "./components/NewsLetter";
import Footer from "./components/Footer";

function Home() {
  return (
    <div>
      <Navbar />
      <Hero />
      <About />
      {/* <QuoteImage/> */}
      <Legacy />
      <Speakers />
      <Quote />
      {/* <Slider/> */}
      <Blog/>
      <NewsLetter/>
      <Footer/>
    </div>
  );
}

export default Home;
