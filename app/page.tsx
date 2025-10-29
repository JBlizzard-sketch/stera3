"use client";

import React from "react";
import Hero from "@/components/Hero";
import Button from "@/components/Button";
import Card from "@/components/Card";
import ProductGrid from "@/components/ProductGrid";
import Testimonial from "@/components/Testimonial";
import Stats from "@/components/Stats";
import Newsletter from "@/components/Newsletter";
import TrustBadges from "@/components/TrustBadges";
import { motion } from "framer-motion";
import { Phone, MessageCircle, Clock } from "lucide-react";
import { products } from "@/lib/products";
import { blogPosts } from "@/lib/blog-posts-rich";

export default function HomePage() {
  const featuredProducts = products.filter(p => p.featured).slice(0, 6);

  const latestBlogPosts = blogPosts.slice(0, 3);

  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "Regular Customer",
      image: "/attached_assets/stock_images/diverse_group_of_smi_d2b8c723.jpg",
      rating: 5,
      text: "STERA Pharmacy has been my go-to for all my medication needs. The pharmacists are knowledgeable, friendly, and always take time to answer my questions. Their WhatsApp ordering service is incredibly convenient!",
    },
    {
      name: "Michael Chen",
      role: "Healthcare Professional",
      image: "/attached_assets/stock_images/diverse_group_of_smi_a611a266.jpg",
      rating: 5,
      text: "As a doctor, I appreciate the professionalism and accuracy at STERA Pharmacy. They ensure my patients receive the right medications with proper counseling. Highly recommend for quality pharmaceutical care.",
    },
    {
      name: "Amina Hassan",
      role: "Senior Citizen",
      image: "/attached_assets/stock_images/diverse_group_of_smi_026d39df.jpg",
      rating: 5,
      text: "Managing multiple medications can be confusing, but the team at STERA makes it easy. They organize my prescriptions, remind me about refills, and even deliver to my home. Excellent service!",
    },
  ];

  return (
    <>
      <Hero
        title="Your Trusted Healthcare Partner"
        subtitle="Quality medications, professional advice, and caring service for your health and wellbeing."
      >
        <Button
          variant="primary"
          href="https://wa.me/254XXXXXXXXX?text=Hello%20STERA%20Pharmacy!%20I%27d%20like%20to%20place%20an%20order."
        >
          Order on WhatsApp
        </Button>
        <Button variant="secondary" href="/products">
          Explore Products
        </Button>
      </Hero>

      <Stats />

      <section className="py-16 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-steraBgDark mb-4">
              Featured Products
            </h2>
            <p className="text-lg text-steraGray max-w-2xl mx-auto">
              Explore our top pharmaceutical products and health essentials
            </p>
          </motion.div>
          <ProductGrid products={featuredProducts} />
          <div className="text-center mt-12">
            <Button variant="secondary" href="/products">
              View All {products.length} Products
            </Button>
          </div>
        </div>
      </section>

      <TrustBadges />

      <section className="py-16 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-steraBgDark mb-4">
              What Our Customers Say
            </h2>
            <p className="text-lg text-steraGray max-w-2xl mx-auto">
              Trusted by thousands of satisfied customers
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Testimonial
                key={testimonial.name}
                name={testimonial.name}
                role={testimonial.role}
                image={testimonial.image}
                rating={testimonial.rating}
                text={testimonial.text}
                delay={index * 0.15}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 px-4 bg-steraBgLight">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-steraBgDark mb-4">
              Health Tips & Insights
            </h2>
            <p className="text-lg text-steraGray max-w-2xl mx-auto">
              Stay informed with expert advice from our professional pharmacists
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {latestBlogPosts.map((post, index) => (
              <motion.div
                key={post.slug}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card
                  title={post.title}
                  description={post.excerpt}
                  image={post.heroImage.src}
                  imageAlt={post.heroImage.alt}
                  href={`/blog/${post.slug}`}
                >
                  <div className="flex items-center justify-between text-sm text-steraGray mt-4">
                    <span className="bg-steraGold/10 text-steraGold px-3 py-1 rounded-full">
                      {post.category}
                    </span>
                    <span>{post.readTime}</span>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button variant="secondary" href="/blog">
              View All {blogPosts.length} Articles
            </Button>
          </div>
        </div>
      </section>

      <Newsletter />

      <section className="bg-steraGold py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-white">
            <div className="flex items-center justify-center space-x-4">
              <Phone size={32} />
              <div>
                <p className="font-semibold">Call Us</p>
                <p>+254 7XX XXX XXX</p>
              </div>
            </div>
            <div className="flex items-center justify-center space-x-4">
              <MessageCircle size={32} />
              <div>
                <p className="font-semibold">WhatsApp</p>
                <a
                  href="https://wa.me/254XXXXXXXXX?text=Hello%20STERA%20Pharmacy!"
                  className="hover:underline"
                >
                  Chat with us
                </a>
              </div>
            </div>
            <div className="flex items-center justify-center space-x-4">
              <Clock size={32} />
              <div>
                <p className="font-semibold">Open Hours</p>
                <p>Mon-Fri: 8AM - 8PM</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
