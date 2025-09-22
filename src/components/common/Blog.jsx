"use client";
import Link from "next/link";
import { FullblogPosts } from "@/constant";
import { Button } from "../ui/button";
import PostCard from "../ui/PostCard";



export function Blog({
  title = "Blogs",
  description = "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quaerat magni ab dignissimos nisi architecto suscipit",
  showViewAll = true,
  className = "",
}) {
  return (
    <section className={`py-16 bg-secondary ${className}`}>
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-slate-800 mb-4">
            {title}
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            {description}
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8 mb-12 px-50">
         {FullblogPosts.map((post,key)=>
            <PostCard posts={post} key={key}/>
          )}
        </div>

        {showViewAll && (
          <div className="text-center flex justify-center">
            <Button variant="secondary" size="lg" >
              <Link href="/blog">View All Blog Posts</Link>
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}
