"use client";

import React, { useState } from "react";
import { Search, Calendar, User, ArrowRight, Tag } from "lucide-react";
import Footer from "../home/components/Footer";
import Navbar from "@/components/common/Navbar";

const Blog = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

  const categories = [
    { id: "all", name: "All Posts", count: 24 },
    { id: "devotional", name: "Devotional", count: 8 },
    { id: "teaching", name: "Bible Teaching", count: 6 },
    { id: "testimony", name: "Testimonies", count: 5 },
    { id: "ministry", name: "Ministry Updates", count: 5 },
  ];

  const blogPosts = [
    {
      id: 1,
      title: "Walking in Faith Through Difficult Times",
      excerpt:
        "Discover how God's promises sustain us through life's challenges and trials. Learn to trust in His unfailing love.",
      category: "devotional",
      author: "Pastor Smith",
      date: "December 15, 2024",
      readTime: "5 min read",
      image:
        "./assets/old-bench.jpg",
      tags: ["faith", "trust", "difficulty"],
    },
    {
      id: 2,
      title: "Understanding God's Grace in the New Testament",
      excerpt:
        "An in-depth study of grace as revealed throughout the New Testament scriptures and its application in our daily lives.",
      category: "teaching",
      author: "Dr. Johnson",
      date: "December 12, 2024",
      readTime: "8 min read",
      image:
        "https://images.pexels.com/photos/1112048/pexels-photo-1112048.jpeg?auto=compress&cs=tinysrgb&w=600",
      tags: ["grace", "new testament", "scripture"],
    },
    {
      id: 3,
      title: "Miraculous Healing in Honduras",
      excerpt:
        "Read about the incredible testimonies of healing and salvation from our recent outreach mission in Central America.",
      category: "testimony",
      author: "Mission Team",
      date: "December 10, 2024",
      readTime: "6 min read",
      image:
        "https://images.pexels.com/photos/1438761/pexels-photo-1438761.jpeg?auto=compress&cs=tinysrgb&w=600",
      tags: ["healing", "mission", "testimony"],
    },
    {
      id: 4,
      title: "The Power of Prayer in Daily Life",
      excerpt:
        "Practical insights on developing a meaningful prayer life that transforms both you and those around you.",
      category: "devotional",
      author: "Pastor Williams",
      date: "December 8, 2024",
      readTime: "4 min read",
      image:
        "https://images.pexels.com/photos/1287145/pexels-photo-1287145.jpeg?auto=compress&cs=tinysrgb&w=600",
      tags: ["prayer", "spiritual growth", "daily life"],
    },
    {
      id: 5,
      title: "Ministry Expansion into Southeast Asia",
      excerpt:
        "Exciting updates on our new television broadcast reaching millions in Vietnam, Thailand, and surrounding regions.",
      category: "ministry",
      author: "JSM Leadership",
      date: "December 5, 2024",
      readTime: "3 min read",
      image:
        "https://images.pexels.com/photos/1438761/pexels-photo-1438761.jpeg?auto=compress&cs=tinysrgb&w=600",
      tags: ["missions", "expansion", "asia"],
    },
  ];

  const filteredPosts = blogPosts.filter((post) => {
    const matchesSearch =
      post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory =
      selectedCategory === "all" || post.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const featuredPost = blogPosts[0];

  return (
    <div className="bg-gray-50 min-h-screen">
      <Navbar/>
      <div className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Ministry Blog
          </h1>
          <p className="text-lg text-gray-600">
            Encouraging words, biblical insights, and ministry updates
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Featured Post */}
        <div className="bg-white rounded-xl shadow-lg overflow-hidden mb-12">
          <div className="md:flex">
            <div className="md:w-1/2">
              <img
                src={featuredPost.image}
                alt={featuredPost.title}
                className="h-64 md:h-full w-full object-cover"
              />
            </div>
            <div className="md:w-1/2 p-8">
              <div className="flex items-center text-sm text-gray-500 mb-4">
                <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs font-medium mr-3">
                  FEATURED
                </span>
                <Calendar className="w-4 h-4 mr-1" />
                <span className="mr-4">{featuredPost.date}</span>
                <User className="w-4 h-4 mr-1" />
                <span>{featuredPost.author}</span>
              </div>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
                {featuredPost.title}
              </h2>
              <p className="text-gray-600 mb-6 leading-relaxed">
                {featuredPost.excerpt}
              </p>
              <div className="flex items-center justify-between">
                <div className="flex flex-wrap gap-2">
                  {featuredPost.tags.map((tag) => (
                    <span
                      key={tag}
                      className="bg-gray-100 text-gray-600 px-2 py-1 rounded text-sm"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
                <button className="flex items-center text-blue-600 hover:text-blue-700 font-semibold">
                  Read More <ArrowRight className="w-4 h-4 ml-1" />
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar */}
          <div className="lg:w-80 flex-shrink-0">
            <div className="bg-white rounded-lg shadow-lg p-6 mb-8 sticky top-24">
              {/* Search */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Search Articles
                </label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search blog posts..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>

              {/* Categories */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">
                  Categories
                </h3>
                <div className="space-y-2">
                  {categories.map((category) => (
                    <button
                      key={category.id}
                      onClick={() => setSelectedCategory(category.id)}
                      className={`w-full text-left px-3 py-2 rounded-lg transition-colors flex items-center justify-between ${
                        selectedCategory === category.id
                          ? "bg-blue-100 text-blue-700 font-medium"
                          : "text-gray-600 hover:bg-gray-50"
                      }`}
                    >
                      <span>{category.name}</span>
                      <span className="text-sm bg-gray-200 text-gray-600 px-2 py-1 rounded">
                        {category.count}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Blog Posts Grid */}
          <div className="flex-1">
            <div className="mb-6">
              <p className="text-gray-600">
                {filteredPosts.length} articles found
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {filteredPosts.slice(1).map((post) => (
                <article
                  key={post.id}
                  className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-all group"
                >
                  <div className="relative">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute top-3 left-3">
                      <span className="bg-white bg-opacity-90 text-gray-700 px-2 py-1 rounded text-xs font-medium capitalize">
                        {post.category}
                      </span>
                    </div>
                  </div>
                  <div className="p-6">
                    <div className="flex items-center text-sm text-gray-500 mb-3">
                      <Calendar className="w-4 h-4 mr-1" />
                      <span className="mr-4">{post.date}</span>
                      <span className="text-blue-600">{post.readTime}</span>
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors">
                      {post.title}
                    </h3>
                    <p className="text-gray-600 mb-4 leading-relaxed line-clamp-3">
                      {post.excerpt}
                    </p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center text-sm text-gray-500">
                        <User className="w-4 h-4 mr-1" />
                        <span>{post.author}</span>
                      </div>
                      <button className="text-blue-600 hover:text-blue-700 font-semibold text-sm">
                        Read More →
                      </button>
                    </div>
                    <div className="flex flex-wrap gap-1 mt-4">
                      {post.tags.slice(0, 2).map((tag) => (
                        <span
                          key={tag}
                          className="bg-gray-100 text-gray-600 px-2 py-1 rounded text-xs"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {filteredPosts.length === 0 && (
              <div className="text-center py-12">
                <p className="text-gray-500 text-lg">
                  No blog posts found matching your criteria.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
      <Footer/>
    </div>
  );
};

export default Blog;
