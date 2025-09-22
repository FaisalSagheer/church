"use client";
import { Target, Heart, Award, Zap, Facebook, Instagram, Twitter, Youtube, Dumbbell, Users, Clock, Star, Crown, Mail, Phone, MapPin } from 'lucide-react';
export const navItems = [
  { name: "Home", href: "home" },
  { name: "About", href: "about" },
  { name: "Shop", href: "shop" },
  //   { name: "Video", href: "#video" },
    { name: "Faq", href: "/faq" },
    { name: "Blog", href: "/blog" },
  { name: "Contact", href: "contact" },
];

export const FullblogPosts = [
  {
    id: 1,
    title: "Why I Wrote a Book at 83 (And Why You Should Read It)",
    slug: "why-i-wrote-a-book",
    href: "post-page1",
    content: `
      <p>At 83, people expect you to slow down, stay quiet, or stick to bingo. But I believe aging isn't the end of expression, it's the peak of perspective. After decades of living, teaching, painting, raising eyebrows, and asking too many questions, I found myself on my back porch in rural Florida, surrounded by trees, birds, and the kind of stillness that makes you wonder: what if I tried to write it all down?</p>
      
      <h2 class="py-2">So I did.</h2>
      <p>Some Observations and Opinions is the result. It’s not a manifesto. It’s not a self-help manual. It’s a meandering, thoughtful, sometimes funny, sometimes dead-serious collection of essays and reflections on everything from politics and God to abstract painting and the quiet genius of Taoism. It's what happens when a guy who's lived long enough finally stops worrying about what others think, and just writes.</p>
      
      <h2 class="py-2">Why should you read it?</h2>
      <p>Because maybe, just maybe, you'll see your own thoughts, half-formed and unexplored, finally written down by someone who’s walked a few more miles. Or maybe you’ll just enjoy reading the kind of book that doesn’t try to sell you answers, just a bit of honest company.</p>
      
      <h2 class="pt-2">So pull up a chair. Let’s talk.</h2>
    `,
    excerpt:
      "I didn’t write this book to become famous. I wrote it because I still had something to say.",
    image:
      "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=800&h=400&fit=crop",
    date: "March 15, 2024",
    readTime: "8 min read",
    category: "Writing Tips",
    author: "Joel Smith",
  },
  {
    id: 2,
    title: "The Kind of Books I Write",
    slug: "the-kind-of-books-i-write",
    href: "post-page2",
    content: `
      <p>You won't find my books under “bestsellers” at the airport. They don’t have a three-step plan to improve your life. They aren’t thrillers. And I’m not trying to “build a brand.”</p>
      
      <p>What I write are books for thinkers, wanderers, and anyone willing to slow down and listen to a stranger’s point of view, one formed over 80+ years of living, doubting, learning, and sitting quietly.</p>
      <p>My books drift between memoir, philosophy, theology, social commentary, and the kind of humor that sneaks up on you like a raccoon at midnight. I write about Zen and Judaism in the same breath. I question God, praise Him, and roll my eyes at organized religion, sometimes all in the same paragraph.</p>
      
      <p>You could say my writing is unfiltered. You could also say it’s deeply personal. Both are true.</p>
      
      <p>If you're tired of polished platitudes and just want a voice that feels real, a little cranky, a little curious, and always looking for the truth behind the noise, then I invite you to read my work.</p>
      <p>You don’t have to agree with me. You just have to listen.</p>
    `,
    excerpt:
      "Learn how to transform ordinary experiences into extraordinary stories that captivate your audience.",
    image:
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=400&fit=crop",
    date: "March 10, 2024",
    readTime: "6 min read",
    category: "Inspiration",
    author: "Joel Smith",
  },
];


export const footerLinks = {
    'Quick Links': ['Home', 'About', 'Services', 'Trainers', 'Pricing', 'Contact'],
    // 'Services': ['Personal Training', 'Group Classes', 'Nutrition Coaching', 'Online Training', 'Corporate Wellness'],
    'Support': ['Help Center', 'Events', 'Schedule', 'Community Forum','Faq']
  };

export const socialLinks = [
    { icon: Facebook, href: '#', label: 'Facebook' },
    { icon: Instagram, href: '#', label: 'Instagram' },
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Youtube, href: '#', label: 'YouTube' }
  ];

export const products = [
    {
      id: 1,
      title: 'The Expositor\'s Study Bible',
      category: 'books',
      price: 49.99,
      rating: 5,
      image: 'https://images.pexels.com/photos/1112048/pexels-photo-1112048.jpeg?auto=compress&cs=tinysrgb&w=400',
      description: 'Jimmy Swaggart\'s comprehensive study Bible with detailed commentary.'
    },
    {
      id: 2,
      title: 'Worship & Praise Collection',
      category: 'music',
      price: 24.99,
      rating: 5,
      image: 'https://images.pexels.com/photos/167092/pexels-photo-167092.jpeg?auto=compress&cs=tinysrgb&w=400',
      description: 'Beautiful collection of worship songs and hymns.'
    },
    {
      id: 3,
      title: 'Understanding Grace DVD Series',
      category: 'dvd',
      price: 39.99,
      rating: 5,
      image: 'https://images.pexels.com/photos/1040160/pexels-photo-1040160.jpeg?auto=compress&cs=tinysrgb&w=400',
      description: 'In-depth teaching series on God\'s amazing grace.'
    },
    {
      id: 4,
      title: 'Daily Devotional Book',
      category: 'books',
      price: 19.99,
      rating: 5,
      image: 'https://images.pexels.com/photos/1112048/pexels-photo-1112048.jpeg?auto=compress&cs=tinysrgb&w=400',
      description: '365 days of inspirational readings and prayers.'
    },
    {
      id: 5,
      title: 'Bible Study Workbook Set',
      category: 'study',
      price: 34.99,
      rating: 5,
      image: 'https://images.pexels.com/photos/159751/book-address-book-learning-learn-159751.jpeg?auto=compress&cs=tinysrgb&w=400',
      description: 'Complete workbook series for in-depth Bible study.'
    },
    {
      id: 6,
      title: 'Faith & Hope Cross Pendant',
      category: 'gifts',
      price: 29.99,
      rating: 5,
      image: 'https://images.pexels.com/photos/1346330/pexels-photo-1346330.jpeg?auto=compress&cs=tinysrgb&w=400',
      description: 'Beautiful sterling silver cross pendant with chain.'
    }
  ];
