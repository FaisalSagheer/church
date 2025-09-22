"use client";
import { Button } from "@/components/ui/button";
import React from "react";

function NewsLetter() {
  return (
    <div className="bg-primary text-secondary py-20">
    <div className="mx-auto max-w-7xl">

      <div className="text-center mx-auto max-w-lg">
        <h2 className="text-4xl">Sign up for the JSM Newsletter</h2>
        <p className="text-[1rem] pt-3 ">
          Join our community and stay informed with the latest news and updates.
          Simply sign up with your email address.
        </p>
      </div>
      <div>
        <form action="#" method="POST" class="mx-auto mt-16 max-w-xl sm:mt-20">
          <div class="grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2">
            <div>
              <label
                for="first-name"
                class="block text-sm/6 font-semibold text-secondary"
              >
                First name
              </label>
              <div class="mt-2.5">
                <input
                  id="first-name"
                  type="text"
                  name="first-name"
                  autocomplete="given-name"
                  class="block w-full rounded-md bg-white px-3.5 py-2 text-base text-secondary outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600"
                />
              </div>
            </div>
            <div>
              <label
                for="last-name"
                class="block text-sm/6 font-semibold text-secondary"
              >
                Last name
              </label>
              <div class="mt-2.5">
                <input
                  id="last-name"
                  type="text"
                  name="last-name"
                  autocomplete="family-name"
                  class="block w-full rounded-md bg-white px-3.5 py-2 text-base text-secondary outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600"
                />
              </div>
            </div>
            <div class="sm:col-span-2">
              <label
                for="email"
                class="block text-sm/6 font-semibold text-secondary"
              >
                Email
              </label>
              <div class="mt-2.5">
                <input
                  id="email"
                  type="email"
                  name="email"
                  autocomplete="email"
                  class="block w-full rounded-md bg-white px-3.5 py-2 text-base text-secondary outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600"
                />
              </div>
            </div>
          </div>
          <div className="flex justify-end">
            
        <Button variant="secondary" size="lg" className="mt-10 text-sm py-2">
          Sign Up
        </Button>
          </div>
        </form>
      </div>
    </div>    
    </div>
  );
}

export default NewsLetter;
