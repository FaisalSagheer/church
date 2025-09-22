'use client'
import React from 'react'
import { Heart, Users, BookOpen, HandHeart } from "lucide-react";
import Footer from "../home/components/Footer";
import Navbar from '@/components/common/Navbar';
import { Card } from '@/components/ui/card';

const About = () => {
  const values = [
    {
      icon: Heart,
      title: "Love in Action",
      description: "We believe faith is best expressed through love, compassion, and service to others."
    },
    {
      icon: Users,
      title: "Authentic Community",
      description: "Building genuine relationships where people can grow, heal, and find their place."
    },
    {
      icon: BookOpen,
      title: "Biblical Teaching",
      description: "Grounding our lives in God's word with practical, relevant, and transformative messages."
    },
    {
      icon: HandHeart,
      title: "Generous Living",
      description: "Encouraging generosity of time, talents, and resources to impact our community and beyond."
    }
  ];

  const timeline = [
    {
      year: "1999",
      title: "Church Founded",
      description: "Grace Community Church was established with a vision to serve our local community."
    },
    {
      year: "2005", 
      title: "New Building",
      description: "Moved to our current location to accommodate our growing congregation."
    },
    {
      year: "2010",
      title: "Community Outreach",
      description: "Launched our community kitchen and outreach programs."
    },
    {
      year: "2015",
      title: "Youth Center",
      description: "Opened dedicated space for children and youth ministries."
    },
    {
      year: "2020",
      title: "Digital Ministry",
      description: "Expanded online presence and virtual worship opportunities."
    },
    {
      year: "Today",
      title: "Growing Forward",
      description: "Continuing to serve our community with love, faith, and purpose."
    }
  ];

  return (
    <div className="min-h-screen">
      <Navbar/>
      <main className="">
        {/* Hero Section */}
        <section className="py-20 bg-secondary text-primary">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-5xl md:text-6xl font-serif font-bold mb-6">
              About <span className="text-gold">Grace Community</span>
            </h1>
            <p className="text-xl md:text-2xl max-w-3xl mx-auto leading-relaxed opacity-90">
              For over 25 years, we've been a family-centered church committed to helping people 
              discover their purpose, grow in their faith, and make a difference in the world.
            </p>
          </div>
        </section>

        {/* Our Values */}
        <section className="py-20 bg-primary">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-secondary mb-6">
                Our Core Values
              </h2>
              <p className="text-xl text-muted max-w-3xl mx-auto leading-relaxed">
                These values guide everything we do as a church community and shape how we relate to God, 
                each other, and our neighbors.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
              {values.map((value, index) => (
                <Card key={index} className="p-6 text-center bg-gradient-card shadow-card border-0 hover:shadow-lg transition-smooth">
                  <value.icon className="h-12 w-12 text-secondary mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-secondary mb-3">
                    {value.title}
                  </h3>
                  <p className="text-muted leading-relaxed">
                    {value.description}
                  </p>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Our Story */}
        <section className="py-20 bg-secondary">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
              <div>
                <h2 className="text-4xl font-serif font-bold text-primary mb-6">
                  Our Story
                </h2>
                <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                  Grace Community Church began as a small gathering of families who shared a vision 
                  of creating a welcoming space where everyone could encounter God's love and find their purpose.
                </p>
                <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                  Over the years, we've grown from a handful of families meeting in a living room to 
                  a thriving community of hundreds who gather each week to worship, learn, and serve together.
                </p>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Through every season, our heart has remained the same: to be a place where people can 
                  come as they are, discover God's amazing love, and find their place in His story.
                </p>
              </div>
              <div className="bg-secondary rounded-lg p-8 text-primary border-2">
                <h3 className="text-2xl font-serif font-bold mb-4">Our Mission</h3>
                <p className="mb-6 opacity-90 leading-relaxed">
                  To create a community where people can encounter God's love, find their purpose, 
                  and be equipped to make a meaningful impact in their families, workplaces, and neighborhoods.
                </p>
                <h3 className="text-2xl font-serif font-bold mb-4">Our Vision</h3>
                <p className="opacity-90 leading-relaxed">
                  To be a church that reaches across all backgrounds, ages, and walks of life to 
                  build God's kingdom together, one relationship at a time.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Timeline */}
        <section className="py-20 bg-primary text-secondary">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-serif font-bold mb-6">
                Our Journey
              </h2>
              <p className="text-xl text-muted max-w-3xl mx-auto leading-relaxed">
                Take a look at some key milestones in our church's history and growth.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {timeline.map((event, index) => (
                <Card key={index} className="p-6 bg-gradient-card shadow-card border-0">
                  <div className="text-center text-secondary">
                    <div className="text-3xl font-bold mb-2">{event.year}</div>
                    <h3 className="text-xl font-semibold  mb-3">{event.title}</h3>
                    <p className="text-muted leading-relaxed">{event.description}</p>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Leadership */}
        <section className="py-20 bg-secondary">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-serif font-bold text-primary mb-6">
                Our Leadership Team
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
                Meet the dedicated leaders who shepherd our community with wisdom, compassion, and faithfulness.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                { name: "Pastor David Johnson", role: "Senior Pastor", bio: "Leading our community for over 15 years with a heart for discipleship and community outreach." },
                { name: "Sarah Martinez", role: "Worship Pastor", bio: "Passionate about creating meaningful worship experiences that help people connect with God." },
                { name: "Michael Chen", role: "Youth Pastor", bio: "Dedicated to helping young people navigate faith and life with authentic community support." },
                { name: "Lisa Thompson", role: "Children's Director", bio: "Creating safe, fun environments where children can learn about God's love." },
                { name: "Robert Williams", role: "Outreach Coordinator", bio: "Connecting our church with the broader community through service and partnerships." },
                { name: "Grace Anderson", role: "Small Groups Director", bio: "Fostering deep relationships and spiritual growth through intimate community connections." }
              ].map((leader, index) => (
                <Card key={index} className="p-6 text-center bg-gradient-card shadow-card border-2">
                  <div className="w-24 h-24 rounded-full mx-auto mb-4 flex items-center justify-center">
                    <Users className="h-12 w-12 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold text-primary mb-1">{leader.name}</h3>
                  <p className="text-secondary-foreground font-medium mb-3">{leader.role}</p>
                  <p className="text-muted-foreground text-sm leading-relaxed">{leader.bio}</p>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default About;